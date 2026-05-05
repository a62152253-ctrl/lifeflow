# 🚀 LifeFlow Deployment Guide

## 📋 Przed deploymentem

### 🔧 Wymagania
- Node.js 18+ (zalecane)
- Konto Vercel lub Netlify
- Skonfigurowany `GEMINI_API_KEY`

## 🌐 Deployment na Vercel

### Desktop (główny projekt)
```bash
# 1. Zainstaluj Vercel CLI
npm i -g vercel

# 2. Zaloguj się
vercel login

# 3. Deploy z głównego folderu
cd /c/XAMPP2/htdocs/lifeflow
vercel --prod

# 4. Link: https://lifeflow.vercel.app
```

### Mobile (mobile-app)
```bash
# 1. Przejdź do folderu mobile
cd /c/XAMPP2/htdocs/lifeflow/mobile-app

# 2. Deploy
vercel --prod

# 3. Link: https://lifeflow-mobile.vercel.app
```

## 🌐 Deployment na Netlify

### Desktop (główny projekt)
```bash
# 1. Zainstaluj Netlify CLI
npm i -g netlify-cli

# 2. Zaloguj się
netlify login

# 3. Build i deploy
cd /c/XAMPP2/htdocs/lifeflow
npm run build
netlify deploy --prod --dir=dist

# 4. Link: https://lifeflow.netlify.app
```

### Mobile (mobile-app)
```bash
# 1. Build mobile
cd /c/XAMPP2/htdocs/lifeflow/mobile-app
npm run build

# 2. Deploy
netlify deploy --prod --dir=dist

# 3. Link: https://lifeflow-mobile.netlify.app
```

## 🔥 Environment Variables

### Vercel
- Dashboard → Settings → Environment Variables
- Dodaj `GEMINI_API_KEY`

### Netlify
- Site settings → Build & deploy → Environment
- Dodaj `GEMINI_API_KEY`

## 📱 PWA Features (po dodaniu)

Po dodaniu PWA:
- ✅ Instalacja jako aplikacja
- ✅ Offline support
- ✅ Push notifications
- ✅ App icons

## 🔄 Automatyczny deployment

### GitHub Actions (opcjonalnie)
```yaml
# .github/workflows/deploy.yml
name: Deploy LifeFlow
on:
  push:
    branches: [main]
jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: '18'
      - run: npm ci
      - run: npm run build
      - uses: amondnet/vercel-action@v20
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
          vercel-org-id: ${{ secrets.ORG_ID }}
          vercel-project-id: ${{ secrets.PROJECT_ID }}
```

## 📊 Status deploymentu

| Platforma | Desktop | Mobile | Status |
|-----------|----------|---------|---------|
| Vercel | [lifeflow.vercel.app](https://lifeflow.vercel.app) | [lifeflow-mobile.vercel.app](https://lifeflow-mobile.vercel.app) | ⏳ Przygotowane |
| Netlify | [lifeflow.netlify.app](https://lifeflow.netlify.app) | [lifeflow-mobile.netlify.app](https://lifeflow-mobile.netlify.app) | ⏳ Przygotowane |
| GitHub | ✅ Aktywne | ✅ Aktywne | ✅ Gotowe |

## 🎯 Next steps

1. **Wybierz platformę** (Vercel zalecany)
2. **Skonfiguruj environment variables**
3. **Deploy desktop version**
4. **Deploy mobile version**
5. **Test obu wersji**
6. **Dodaj PWA features** (kolejny krok)

---

**🚀 LifeFlow gotowy do deploymentu!**
