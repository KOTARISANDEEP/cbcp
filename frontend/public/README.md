# Public Assets Directory

This directory contains all static assets for the CBCP project.

## Folder Structure

```
public/
├── images/          # Image files (PNG, JPG, SVG, etc.)
├── icons/           # Icon files (SVG, PNG)
├── fonts/           # Custom font files
├── videos/          # Video files (MP4, WebM, etc.)
└── hero.mp4         # Hero section video (existing)
```

## Usage

- **Images**: Store all image assets in the `images/` folder
- **Icons**: Store icon files in the `icons/` folder  
- **Fonts**: Store custom font files in the `fonts/` folder
- **Videos**: Store video files in the `videos/` folder

## Next.js Public Directory

Files in the `public/` directory are served statically by Next.js and can be referenced from the root of your application.

### Examples:
- `public/images/logo.png` → `/images/logo.png`
- `public/icons/menu.svg` → `/icons/menu.svg`
- `public/videos/hero.mp4` → `/videos/hero.mp4`

## Asset Guidelines

1. **Optimize images** before adding to the project
2. **Use appropriate formats** (WebP for photos, SVG for icons)
3. **Keep file names descriptive** and use kebab-case
4. **Organize by type** in appropriate subdirectories 