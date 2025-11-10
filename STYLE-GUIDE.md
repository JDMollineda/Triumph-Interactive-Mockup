# Triumph Project Style Guide

## CSS Naming Convention (BEM-like)

We use a BEM-like naming convention for CSS classes to maintain clarity and scalability. BEM stands for Block, Element, Modifier.

### Pattern

```css
.block {}                     /* Component/section */
.block__element {}           /* Child of block */
.block__element--modifier {} /* Variant of element */
```

### Examples

```html
<!-- Navigation example -->
<nav class="header__nav">
  <a class="header__nav-link">Home</a>
  <button class="header__nav-btn header__nav-btn--give">Give Online</button>
</nav>

<!-- Hero section example -->
<section class="hero">
  <h1 class="hero__title">Welcome</h1>
  <div class="hero__cta">
    <button class="hero__cta-btn hero__cta-btn--primary">Learn More</button>
  </div>
</section>
```

### Rules

1. **Block Names**
   - Use meaningful, descriptive names
   - Examples: `header`, `hero`, `mission`, `stories`

2. **Elements**
   - Join with double underscore `__`
   - Describe the element's purpose
   - Examples: `hero__title`, `mission__card`

3. **Modifiers**
   - Join with double dash `--`
   - Describe the variant
   - Examples: `header__nav-btn--give`, `hero__cta-btn--primary`

4. **State Classes**
   - Use standalone utility classes for states
   - Examples: `.hidden`, `.bg-hide`, `.rotate-90`

### Utility Classes

```css
.hidden { /* visibility utilities */ }
.bg-hide { /* background utilities */ }
.rotate-90 { /* transform utilities */ }
```

### Section-Specific Patterns

1. **Header/Navigation**
   ```css
   .header__nav
   .header__nav-link
   .header__nav-btn
   .header__nav-toggle
   ```

2. **Hero Section**
   ```css
   .hero
   .hero__title
   .hero__subtitle
   .hero__cta
   ```

3. **Mission Section**
   ```css
   .mission
   .mission__card
   .mission__title
   ```

4. **Stories Section**
   ```css
   .stories
   .stories__grid
   .stories__card
   ```

5. **Footer**
   ```css
   .footer
   .footer__nav
   .footer__social
   ```

### Bootstrap Integration

- Use Bootstrap's utility classes for spacing, flex, and grid
- Examples: `d-flex`, `justify-content-center`, `mt-5`
- Combine with our BEM classes for custom styling

### JavaScript Hooks

- Use `js-` prefix for JavaScript-specific selectors
- Keep separate from styling classes
- Example: `js-nav-toggle`

### File Organization

```
styles/
├── main.css        # Entry point
├── _variables.css  # Custom properties
├── _utilities.css  # Shared utilities
└── sections/       # Component styles
    ├── header.css
    ├── hero.css
    └── mission.css
```

### Code Style

- Use 2 spaces for indentation
- Order properties alphabetically
- Group related properties
- Add comments for complex selectors

## HTML Patterns

### Section Template

```html
<section class="block">
  <div class="block__header">
    <h2 class="block__title">Section Title</h2>
  </div>
  <div class="block__content">
    <!-- Content here -->
  </div>
</section>
```

### Component Template

```html
<div class="component">
  <div class="component__header">
    <h3 class="component__title">Component Title</h3>
  </div>
  <div class="component__body">
    <!-- Content here -->
  </div>
  <div class="component__footer">
    <!-- Footer content -->
  </div>
</div>
```

## Best Practices

1. **Semantics First**
   - Use semantic HTML elements
   - Add ARIA labels where needed
   - Ensure proper heading hierarchy

2. **Responsive Design**
   - Mobile-first approach
   - Use Bootstrap breakpoints
   - Test across devices

3. **Performance**
   - Minimize specificity
   - Avoid deep nesting
   - Use utility classes for common patterns

4. **Accessibility**
   - Include proper ARIA attributes
   - Maintain color contrast
   - Support keyboard navigation