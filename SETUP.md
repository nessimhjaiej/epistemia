# Development Environment Setup Guide

## Prerequisites
- Node.js 18 LTS or higher
- npm 9+ or yarn 3+
- Angular CLI 17+

## Installation Steps

### 1. Install Node Modules
```bash
npm install
```

### 2. Install Angular CLI Globally (Optional)
```bash
npm install -g @angular/cli
```

### 3. Start Development Server
```bash
npm start
# or
ng serve
```

Navigate to `http://localhost:4200/` in your browser.

### 4. Build for Production
```bash
npm run build
# or
ng build
```

The build artifacts will be stored in the `dist/` directory.

## Available Scripts

- `npm start` - Start dev server (http://localhost:4200)
- `npm run build` - Build for production
- `npm run watch` - Watch mode for development
- `npm test` - Run unit tests (when configured)

## Project Development

### Adding New Components
```bash
ng generate component features/new-feature
```

### Adding New Services
```bash
ng generate service core/services/new-service
```

### File Structure Best Practices

- **Core**: Singleton services, guards, interceptors
- **Shared**: Reusable components, pipes, directives
- **Features**: Standalone feature modules/components
- **Assets**: Static files, images, audio, data

## Environment Variables

Create `.env` file in root (optional):
```
NG_APP_ENVIRONMENT=development
```

## Troubleshooting

### Port Already in Use
```bash
ng serve --port 4300
```

### Module Not Found
```bash
npm install
rm -rf node_modules
npm install
```

### Clear Angular Cache
```bash
ng cache clean
```

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Performance Tips

1. Use lazy loading for routes
2. Implement OnPush change detection
3. Unsubscribe from observables
4. Use trackBy in *ngFor loops
5. Optimize images and assets

## References

- [Angular Documentation](https://angular.io/docs)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [RxJS Documentation](https://rxjs.dev/)
