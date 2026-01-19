# Time & Date Card

[![hacs_badge](https://img.shields.io/badge/HACS-Custom-41BDF5.svg)](https://github.com/hacs/integration)

A custom Home Assistant Lovelace card displaying the current time and date with a beautiful overlay effect.

## Features

- Real-time clock updating every second
- Beautiful date format with ordinal suffixes (1st, 2nd, 3rd, etc.)
- 12-hour or 24-hour time format
- Optional seconds display
- Overlay blend mode for visual effect

## Installation

### HACS (Recommended)

1. Open HACS in your Home Assistant
2. Go to "Frontend" section
3. Click the three dots menu → "Custom repositories"
4. Add this repository URL with category "Dashboard"
5. Install "Time & Date Card"
6. Restart Home Assistant

### Manual Installation

1. Download `time-date-card.js`
2. Copy to `/config/www/time-date-card.js`
3. Add resource in Lovelace:
   ```yaml
   resources:
     - url: /local/time-date-card.js
       type: module
   ```

## Configuration

```yaml
type: custom:time-date-card
show_seconds: false    # Optional: show seconds (default: false)
time_format: '12h'     # Optional: '12h' or '24h' (default: '12h')
```

## Options

| Name | Type | Default | Description |
|------|------|---------|-------------|
| `show_seconds` | boolean | `false` | Whether to show seconds |
| `time_format` | string | `'12h'` | Time format: `'12h'` or `'24h'` |
