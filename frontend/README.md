# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

## Frontend standalone

Este frontend agora funciona sozinho com dados mock. Você pode testar a interface, fazer login com o usuário demo e criar agendamentos sem precisar do backend.

- Para rodar localmente: `npm install` e `npm run dev` dentro de `frontend/`
- O mock inclui profissionais, serviços, clientes e agendamentos de exemplo.
- Se quiser conectar a um backend real, ainda é possível definindo `VITE_API_URL`.

## Vercel deployment

This project is ready to be deployed from the `front/` folder.

- Build command: `npm run build`
- Output directory: `dist`
- Set the environment variable `VITE_API_URL` in Vercel to the production backend URL if you want backend integration.
- Ensure the project root is `front/` in Vercel, so only the frontend is deployed.
