# MyPower company website

The company site for MyPower: Home, Products, a page for each product, Batteries, Technology, About, Support, Contact and Query. Frontend only, in Bangla and English, with a light and a dark theme. It does not link to the online shop.

```bash
npm install
npm run dev      # http://localhost:5180
npm run build    # makes dist/
```

- `src/data/site.js`: phone, email, address, menu and questions
- `src/data/batteries.js`: the three batteries and their numbers
- `src/data/products.js`: phones, audio, watches and accessories. A note at the top explains how to add a product or a group.
- `src/lib/assistant.js`: the rules the assistant answers with. It is not an AI model; a note at the top explains how to connect one.
- `src/lib/send.js`: where the forms go. Now they open the visitor's WhatsApp or email and store nothing.
- `src/components/site/Battery3D.jsx`: the 3D battery, drawn from the battery numbers

When you put the site online, send every unknown address to `index.html`.
