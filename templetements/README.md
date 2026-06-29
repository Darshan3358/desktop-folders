# Emirates Logistics Home Hero Slider Templates for Elementor

This folder contains two pre-configured Elementor Pro templates that replicate the home hero slider from the Emirates Logistics design. Both templates feature responsive typography, custom navigation style, background overlays for readability, and a micro-animated orange pill button.

---

## 📂 Available Templates

### 1. Option A: Slides Widget (`elementor-slides-template.json`)
- **Widget Used**: Standard Elementor Pro `slides` widget.
- **Best For**: Maximum compatibility and stability, or sites using the legacy Section/Column structure.
- **Editable Areas**: 
  - Image: Background image selector per slide.
  - Text fields: Edit under Slide > Content. Note that the subtitle, main title, and inner title are split using HTML spans inside the Title field (e.g. `<span class="slide-subtitle">Supply chain</span><h1 class="slide-maintitle">Excellence</h1>...`).
  - Button Text & Link.

### 2. Option B: Container-based Nested Carousel (`elementor-nested-carousel-template.json`)
- **Widget Used**: Modern Elementor Pro `nested-carousel` widget.
- **Best For**: 100% visual editing where every single header and paragraph is its own Elementor widget.
- **Editable Areas**:
  - Image: Standard Container background options (classic background) for each slide Container (allows custom mobile/tablet backgrounds!).
  - Texts: Three separate Heading widgets (Subtitle, Main Title, Inner Title) and one Text Editor widget (Description) inside each slide Container.
  - Button: Standard Elementor Button widget inside each slide Container.

---

## 🚀 How to Import into Elementor

1. Go to your **WordPress Dashboard**.
2. Navigate to **Templates > Saved Templates**.
3. Click the **Import Templates** button at the top of the page.
4. Choose the JSON file of the option you prefer (`elementor-slides-template.json` or `elementor-nested-carousel-template.json`) and click **Import Now**.
5. Once imported, you can insert it into any page:
   - Edit the page with Elementor.
   - Click the folder icon (Add Template) in the editing area.
   - Go to **My Templates**, locate the imported template, and click **Insert**.

---

## ⚙️ Prerequisites & Settings

### For Option A (Slides Widget)
- **Elementor Pro** must be active.

### For Option B (Nested Carousel)
- **Elementor Pro** must be active.
- Ensure Flexbox Containers and Nested Elements are enabled:
  1. Go to **Elementor > Settings > Features**.
  2. Set **Flexbox Container** to **Active**.
  3. Set **Nested Elements** to **Active**.
  4. Save changes.

---

## 🎨 Customizations

- **Replacing Images**: Under each slide, click the background image field and select an image from your WordPress media library.
- **Colors**: Both templates use `#FF9400` for the accent brand color. You can change this by editing the Custom CSS (stored in the widget's Advanced tab under Custom CSS) or by modifying the style settings of the widgets.
