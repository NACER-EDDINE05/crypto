# Crypto Portfolio Dashboard - Setup Guide

## Overview

This is a professional web-based cryptocurrency portfolio dashboard built with React, Tailwind CSS, and shadcn/ui. It provides a clean, modern interface for managing cryptocurrency holdings with real-time search, advanced filtering, and portfolio analytics.

## Design Philosophy

**Modern Fintech Minimalism** - The dashboard features:
- Clean, professional aesthetic inspired by platforms like Coinbase and Kraken
- Deep slate text on white backgrounds with vibrant teal accents
- Generous whitespace and subtle depth effects
- Smooth transitions and hover effects
- Professional typography (Poppins for headers, Inter for body, IBM Plex Mono for data)

## Features

### Current Features
- ✅ Dashboard with portfolio overview stats
- ✅ Holdings table with CRUD operations
- ✅ Real-time search by name or symbol
- ✅ Advanced filtering (sort, quantity range)
- ✅ Portfolio distribution chart
- ✅ Quick statistics card
- ✅ Professional sidebar navigation
- ✅ Responsive design

### Planned Features
- 📋 Export functionality (CSV/JSON)
- 📊 Advanced analytics and charts
- 🔔 Price alerts
- 📱 Mobile app version

## Backend Integration

### Spring Boot API Configuration

The dashboard connects to a Spring Boot backend with the following endpoints:

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/cryptos` | GET | List all cryptocurrencies |
| `/cryptos` | POST | Add new cryptocurrency |
| `/cryptos/{id}` | GET | Get specific cryptocurrency |
| `/cryptos/{id}` | PUT | Update cryptocurrency |
| `/cryptos/{id}` | DELETE | Delete cryptocurrency |
| `/cryptos/stats` | GET | Get portfolio statistics |
| `/cryptos/search?nom=query` | GET | Search by name |
| `/cryptos/symbole/{symbol}` | GET | Get by symbol |
| `/cryptos/tri?ordre=asc\|desc` | GET | Get sorted list |
| `/cryptos/top5` | GET | Get top 5 holdings |

### Setting Up CORS

Your Spring Boot backend needs CORS enabled to allow requests from the frontend. Add this to your Spring Boot configuration:

```java
@Configuration
public class CorsConfig {
    @Bean
    public WebMvcConfigurer corsConfigurer() {
        return new WebMvcConfigurer() {
            @Override
            public void addCorsMappings(CorsRegistry registry) {
                registry.addMapping("/cryptos/**")
                    .allowedOrigins("http://localhost:3000", "https://*.manus.computer")
                    .allowedMethods("GET", "POST", "PUT", "DELETE", "PATCH")
                    .allowedHeaders("*")
                    .allowCredentials(true)
                    .maxAge(3600);
            }
        };
    }
}
```

### Configuring the API URL

The dashboard uses the following configuration for the API endpoint:

**Local Development:**
```
API URL: http://localhost:8080
```

**Environment Variable:**
You can set the API URL via the `VITE_API_URL` environment variable:
```bash
VITE_API_URL=http://your-api-server:8080
```

**In Code:**
The configuration is centralized in `client/src/lib/config.ts`. Update the `baseUrl` to match your backend location.

## Running the Dashboard

### Development Mode
```bash
cd crypto-dashboard
pnpm dev
```
The dashboard will be available at `http://localhost:3000`

### Production Build
```bash
pnpm build
pnpm start
```

## Project Structure

```
client/
├── src/
│   ├── components/
│   │   ├── DashboardLayout.tsx      # Main layout wrapper
│   │   ├── Sidebar.tsx              # Navigation sidebar
│   │   ├── Header.tsx               # Portfolio stats header
│   │   ├── CryptoTable.tsx          # Holdings table with search/filter
│   │   ├── SearchFilter.tsx         # Search and filter controls
│   │   └── ui/                      # shadcn/ui components
│   ├── pages/
│   │   └── Home.tsx                 # Main dashboard page
│   ├── hooks/
│   │   └── useApi.ts                # API call hook
│   ├── lib/
│   │   └── config.ts                # Configuration
│   ├── App.tsx                      # App routing
│   ├── index.css                    # Global styles and theme
│   └── main.tsx                     # Entry point
├── public/
│   ├── favicon.ico
│   └── robots.txt
└── index.html
```

## Customization

### Changing Colors

Edit `client/src/index.css` to modify the color palette:

```css
:root {
  /* Primary teal accent */
  --primary: oklch(0.42 0.16 262.7);
  
  /* Background and foreground */
  --background: oklch(0.98 0.001 286.375);
  --foreground: oklch(0.2 0.01 280);
  
  /* ... other colors ... */
}
```

### Changing Fonts

Update the Google Fonts import in `client/index.html`:

```html
<link href="https://fonts.googleapis.com/css2?family=YourFont:wght@400;700&display=swap" rel="stylesheet" />
```

Then update the font variables in `client/src/index.css`:

```css
--font-display: 'YourFont', sans-serif;
--font-body: 'YourFont', sans-serif;
```

### Adding New Pages

1. Create a new file in `client/src/pages/`
2. Wrap it with `DashboardLayout` for consistent styling
3. Add a route in `client/src/App.tsx`

## Troubleshooting

### API Connection Issues

**Problem:** "Failed to fetch" errors
- Ensure your Spring Boot backend is running on the correct port
- Check that CORS is properly configured
- Verify the API URL in `client/src/lib/config.ts`

**Problem:** No data displaying
- Check browser console for errors (F12 → Console tab)
- Verify your backend has data in the database
- Test the API directly: `curl http://localhost:8080/cryptos`

### Styling Issues

**Problem:** Colors not applying
- Clear browser cache (Ctrl+Shift+Delete)
- Restart the dev server (`pnpm dev`)
- Check that `client/src/index.css` is properly imported

## Browser Support

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+

## Performance Optimization

The dashboard includes several optimizations:

- **Memoized filtering**: Search and filter operations are memoized to prevent unnecessary recalculations
- **Lazy loading**: Components load on demand
- **Optimized re-renders**: React hooks prevent unnecessary component updates
- **CSS optimization**: Tailwind CSS purges unused styles in production

## Security Considerations

- **Private keys**: The backend API excludes the `clePrivee` field from responses
- **Input validation**: All user inputs are validated before sending to the API
- **CORS**: Only allow trusted origins in your backend CORS configuration

## Support

For issues or feature requests, please refer to the main project documentation or contact the development team.

## License

MIT
