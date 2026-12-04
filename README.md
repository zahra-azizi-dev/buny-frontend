# 🧸 Buny Shop

### Kids Clothing & Baby Essentials E-commerce Website

Buny is a modern and playful e-commerce website designed for kids' clothing, baby essentials, and children's accessories.

The project focuses on creating a pleasant and user-friendly shopping experience with a clean interface, playful visual elements, responsive layouts, and interactive shopping features.

Built with **Next.js, React, Tailwind CSS, Zustand, and Supabase**, Buny combines a modern frontend architecture with a database-powered backend to deliver a functional online shopping experience.

---

## 🌐 Live Demo

**Website:** [https://buny-frontend.vercel.app](https://buny-frontend.vercel.app)

---

## ✨ Features

### 🛍️ Shopping Experience
- Browse products across different categories.
- View product details, images, prices, and available options.
- Filter products by category and color.
- Search for products.
- View product information through Quick View.
- Explore featured products and product collections.

### 🛒 Shopping Cart
- Add products to the shopping cart.
- Select product colors and sizes.
- Update product quantities.
- Automatically calculate cart totals.
- Apply shipping costs based on the order amount.
- Persist cart data using Zustand.

### ❤️ Wishlist
- Add products to your wishlist.
- Remove products from your wishlist.
- Manage saved products in a dedicated wishlist page.

### ⚖️ Product Comparison
- Compare products using the comparison feature.

### 🔐 Authentication
- User registration.
- User login and logout.
- Authentication state management with Supabase.

### 📝 Blog
- Browse blog posts.
- View individual blog articles.
- Dynamic blog pages using post slugs.
- Display post images and content.

### 📱 Responsive Design
- Responsive layouts for desktop, tablet, and mobile devices.
- Mobile-friendly navigation.
- Interactive menus and shopping components.

### 🎨 User Interface
- Clean and playful design inspired by children's stores.
- Custom illustrations and decorative elements.
- Product image galleries.
- Interactive animations and transitions.
- Custom header and footer.

---

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| Next.js | React framework and application routing |
| React | Building reusable UI components |
| JavaScript | Application functionality |
| Tailwind CSS | Styling and responsive layouts |
| Zustand | Global state management |
| Supabase | Database and authentication |
| Cloudinary | Product and website image hosting |
| Lucide React | Interface icons |
| React Icons | Additional icon library |
| Vercel | Deployment and hosting |

---

## 🗄️ Backend & Database

Buny uses **Supabase** as its backend service.

Supabase provides database functionality and authentication for the application.

The database is organized into several related tables, including:

- Products
- Product Images
- Product Colors
- Product Sizes
- Product Categories
- Product Brands
- Product Tags
- Categories
- Brands
- Sizes
- Tags
- Orders
- Order Items
- Posts

The database structure supports product management, category relationships, product variations, and blog content.

---

## 📂 Project Structure

```text
buny-shop/
│
├── public/
│   └── icons/
│
├── src/
│   ├── app/
│   │   ├── checkout/
│   │   ├── contact/
│   │   ├── faq/
│   │   ├── login/
│   │   ├── order-success/
│   │   ├── shop/
│   │   ├── signup/
│   │   └── wishlist/
│   │
│   ├── components/
│   ├── context/
│   ├── lib/
│   └── store/
│
├── supabase/
├── .env.local
├── .gitignore
├── package.json
└── README.md
```

---

## 🚀 Getting Started

Follow these steps to run the project locally.

### 1. Clone the Repository

```bash
git clone https://github.com/zahra-azizi-dev/buny-frontend.git
```

### 2. Navigate to the Project Directory

```bash
cd buny-shop
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure Environment Variables

Create a `.env.local` file in the root directory and add your Supabase credentials:

```env

```

Replace the placeholder values with your own Supabase project credentials.

**Important:** Never commit private API keys or service role keys to GitHub.

### 5. Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to view the application.

---

## ☁️ Deployment

The frontend application is deployed on **Vercel** and connected to the GitHub repository.

Every new push to the main branch can trigger an automatic deployment.

**Live Website:** https://buny-frontend.vercel.app

---

## 👩‍💻 Developer

**Zahra Azizi**

Frontend Developer

- GitHub: [zahra-azizi-dev](https://github.com/zahra-azizi-dev)

---

## 📄 License

This project was developed for educational and portfolio purposes.
