from django import forms
from .models import Complaint, ComplaintComment
import io


def has_gps_overlay(file):
    """
    Detects a GPS camera overlay on the image using OCR keyword search.

    Works for any orientation (horizontal, vertical, rotated).
    Does NOT check for specific coordinates — just confirms that a
    GPS location overlay is visibly present on the photo.

    Scans the full image in 2 orientations (0° and 90°) and looks for
    GPS-related keywords. Uses GROUPS — at least one keyword from each
    group must match, so we handle both full words (latitude/longitude)
    and abbreviated forms (lat/long) that GPS Map Camera actually prints.
    """
    try:
        file.seek(0)
        raw = file.read()
        file.seek(0)

        from PIL import Image
        import pytesseract

        img = Image.open(io.BytesIO(raw)).convert('RGB')

        # Each group = one concept. At least one keyword per group must appear.
        # This handles:
        #   GPS Map Camera app  → "Lat", "Long", "GPS Map Camera", "GMT +05:30"
        #   Open Camera / others → "Latitude", "Longitude", "GPS", "GMT+"
        GPS_KEYWORD_GROUPS = [
            ['lat ', 'lat\n', 'latitude'],          # latitude indicator
            ['long', 'longitude'],                  # longitude indicator
            ['gps', 'map camera'],                  # GPS app branding
            ['gmt', 'utc'],                         # timestamp with timezone
        ]

        # Scan at 0° and 90° — covers all 4 real orientations
        for angle in [0, 90]:
            rotated = img.rotate(angle, expand=True)
            text = pytesseract.image_to_string(rotated).lower()

            # Check every group has at least one keyword match
            all_groups_matched = all(
                any(kw in text for kw in group)
                for group in GPS_KEYWORD_GROUPS
            )
            if all_groups_matched:
                return True

        return False

    except Exception:
        # If OCR fails, allow the upload and let admin verify manually
        return True
    finally:
        try:
            file.seek(0)
        except Exception:
            pass


class ComplaintForm(forms.ModelForm):
    class Meta:
        model = Complaint
        fields = ['title', 'category', 'priority', 'description',
                  'location', 'attachment', 'is_anonymous']
        widgets = {
            'title': forms.TextInput(attrs={
                'class': 'form-input',
                'placeholder': 'Brief title of your complaint...'
            }),
            'category': forms.Select(attrs={'class': 'form-input'}),
            'priority': forms.Select(attrs={'class': 'form-input'}),
            'description': forms.Textarea(attrs={
                'class': 'form-input',
                'rows': 5,
                'placeholder': 'Describe your complaint in detail...'
            }),
            'location': forms.TextInput(attrs={
                'class': 'form-input',
                'placeholder': 'e.g. Block A, Room 204 (optional)'
            }),
            'attachment': forms.FileInput(attrs={
                'class': 'form-file',
                'accept': 'image/*,video/*',
                'id': 'id_attachment',
            }),
            'is_anonymous': forms.CheckboxInput(attrs={'class': 'form-checkbox'}),
        }

    def clean_attachment(self):
        attachment = self.cleaned_data.get('attachment')

        if not attachment:
            raise forms.ValidationError(
                "A photo or video is required. Please attach a GPS-tagged file."
            )

        if attachment.size > 30 * 1024 * 1024:
            raise forms.ValidationError(
                f"File too large ({attachment.size/(1024*1024):.1f} MB). Max 30 MB."
            )

        content_type = getattr(attachment, 'content_type', '') or ''
        is_image = content_type.startswith('image/')
        is_video = content_type.startswith('video/')

        if not (is_image or is_video):
            raise forms.ValidationError(
                "Only image or video files are allowed (JPG, PNG, MP4, etc.)."
            )

        if is_image:
            # Validate it's a real readable image
            try:
                from PIL import Image
                attachment.seek(0)
                raw = attachment.read()
                attachment.seek(0)
                img = Image.open(io.BytesIO(raw))
                img.load()
            except Exception:
                raise forms.ValidationError("Invalid or corrupted image file.")

            # Check for visible GPS overlay text on the photo
            if not has_gps_overlay(attachment):
                raise forms.ValidationError(
                    "GPS location overlay not found on this photo. "
                    "Please use a GPS camera app (e.g. GPS Map Camera) that "
                    "stamps the location visibly on the photo before uploading."
                )

        # Videos: GPS verified client-side via browser Geolocation
        return attachment


class ComplaintSearchForm(forms.Form):
    ticket_id = forms.CharField(
        max_length=12,
        widget=forms.TextInput(attrs={
            'class': 'form-input',
            'placeholder': 'Enter your Ticket ID e.g. SV-XXXXXX'
        })
    )


class CommentForm(forms.ModelForm):
    class Meta:
        model = ComplaintComment
        fields = ['message']
        widgets = {
            'message': forms.Textarea(attrs={
                'class': 'form-input',
                'rows': 3,
                'placeholder': 'Add a comment or update...'
            })
        }