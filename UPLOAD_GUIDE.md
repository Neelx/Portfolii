# 📸 Media Upload Guide for Portfolio

## 🎯 Quick Upload Checklist

### 1. **Videos** (`/public/videos/`)
- [ ] chronark-demo.mp4
- [ ] envshare-demo.mp4  
- [ ] highstorm-demo.mp4
- [ ] unkey-demo.mp4

**Format Requirements:**
- Format: MP4, WebM
- Max size: 50MB per video
- Recommended resolution: 1080p or 720p
- Duration: 10-30 seconds for demos

### 2. **Profile Image** (`/public/images/`)
- [ ] profile.jpg (your main photo)

**Format Requirements:**
- Format: JPG, PNG
- Size: 500x500px minimum
- Professional headshot recommended

### 3. **Company Logos** (`/public/logos/`)
- [ ] brewlabs-logo.png
- [ ] logisticsnow-logo.png
- [ ] superteam-logo.png
- [ ] pdf-mumbai-logo.png

**Format Requirements:**
- Format: PNG (for transparency)
- Size: 200x200px minimum
- Square aspect ratio preferred

## 🔗 LinkedIn Logo Extraction

### Method 1: Direct Download
1. Visit company LinkedIn page
2. Right-click company logo
3. "Save image as..." → rename appropriately
4. Upload to `/public/logos/`

### Method 2: LinkedIn URLs
For companies with public LinkedIn pages, you can use direct URLs:

```tsx
// Alternative approach using LinkedIn CDN
const experiences = [
  {
    company: "BrewLabsHQ",
    logo: "https://media.licdn.com/dms/image/[COMPANY_ID]/company-logo_200_200/0/[TIMESTAMP]/[FILENAME]"
  }
];
```

## 📁 File Organization

```
public/
├── videos/
│   ├── chronark-demo.mp4
│   ├── envshare-demo.mp4
│   ├── highstorm-demo.mp4
│   └── unkey-demo.mp4
├── images/
│   ├── profile.jpg
│   └── project-screenshots/
├── logos/
│   ├── brewlabs-logo.png
│   ├── logisticsnow-logo.png
│   ├── superteam-logo.png
│   └── pdf-mumbai-logo.png
└── favicon.png
```

## 🚀 After Upload

1. Place files in correct directories
2. Restart development server: `pnpm dev`
3. Check browser console for any 404 errors
4. Test all images/videos load correctly

## 💡 Pro Tips

- Optimize images with tools like TinyPNG
- Keep video files under 50MB
- Use descriptive filenames
- Test on mobile devices
- Consider adding alt texts for accessibility

## 🐛 Troubleshooting

**Images not loading?**
- Check file paths are exactly correct
- Ensure files are in `/public/` directory
- Restart development server
- Check browser network tab for 404s

**Videos not playing?**
- Ensure MP4 format
- Check file size (< 50MB)
- Add multiple formats (MP4, WebM) for compatibility
