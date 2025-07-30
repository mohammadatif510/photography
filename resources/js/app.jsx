import './bootstrap';

import { createInertiaApp } from '@inertiajs/react'
import { createRoot } from 'react-dom/client'
import 'bootstrap/dist/css/bootstrap.min.css';
import AppLayout from './Pages/AppLayout';

createInertiaApp({
  resolve: name => {
    const pages = import.meta.glob('./Pages/**/*.jsx', { eager: true })
    const page = pages[`./Pages/${name}.jsx`]
  
    page.default.layout = page.default.layout || (page => <AppLayout>{page}</AppLayout>);
    return page;
  
  },
  setup({ el, App, props }) {
    createRoot(el).render(<App {...props} />)
  },
})
