# Class Name Refactoring Plan

## Current → New Class Name Mapping

### Header Section
```
header-container → header
nav-main → header__nav  ✓
nav-options → header__nav-link  ✓
nav-hidden → header__nav-link--hidden  ✓
give-opt → header__nav-btn--give  ✓
btn-hamburger → header__nav-toggle  ✓
hamburger-line → header__nav-toggle-line  ✓
create-account → header__account
```

### Hero Section
```
hero → hero
hero-call-to-action → hero__cta
plan-visit-btn → hero__cta-btn hero__cta-btn--primary
about-us-btn → hero__cta-btn hero__cta-btn--secondary
counter-social-section → hero__footer
counter → hero__counter
social-icons → hero__social
```

### Welcome Section
```
welcome-container → welcome
welcome-heading → welcome__title
welcome-subheading → welcome__subtitle
welcome-subheading-2-container → welcome__content
welcome-subheading-2 → welcome__text
```

### Mission Section
```
mission-container → mission
background-effect → mission__background
mission-box → mission__header
mission-cards → mission__grid
card-box → mission__card
card-links → mission__card-link
```

### Gospel Section
```
gospel-section → gospel
gospel-child-container → gospel__container
gospel-section-p → gospel__text
gospel-section-p-1 → gospel__text--highlight
```

### Volunteer Section
```
volunteer-section → volunteer
line-volunteer-one → volunteer__line volunteer__line--top
line-volunteer-two → volunteer__line volunteer__line--bottom
volunteer-heading → volunteer__title
volunteer-btn-visit → volunteer__cta-btn
volunteer-image → volunteer__image
```

### Stories Section
```
stories-section → stories
story-headings → stories__header
story-content → stories__content
main-content → stories__primary
secondary-content → stories__secondary
share-story-btn → stories__cta-btn
```

### Footer Section
```
contact-info → footer__contact
logo-footer → footer__logo
footer-social-icons → footer__social
footer-plan-visit → footer__cta-btn footer__cta-btn--primary
footer-log-in → footer__cta-btn footer__cta-btn--secondary
quick-links-content → footer__links
get-in-touch-content → footer__contact-links
```

### Modal/Dialog
```
sign-up-modal → modal modal--signup
form-create-account → modal__form
col-create-account → modal__form-column
```

### Utility Classes (Keep As-Is)
```
hidden
bg-hide
rotate-90
text-brown
text-orange
image-fade
```

## Implementation Plan

1. **Phase 1: Header & Hero (High Impact)** ✓
   - Header section complete
   - Update hero section classes
   - Test responsive behavior

2. **Phase 2: Content Sections (Medium Risk)**
   - Welcome section
   - Mission section
   - Gospel section
   - Volunteer section

3. **Phase 3: Stories & Footer (Low Risk)**
   - Stories section
   - Footer section
   - Test all links and interactions

4. **Phase 4: Modal & Utilities (Isolated)**
   - Modal/dialog components
   - Verify utility class usage
   - Test form functionality

## Testing Checklist

After each phase:
- [ ] Visual regression check
- [ ] Responsive behavior
- [ ] Interactive elements
- [ ] JavaScript functionality
- [ ] Accessibility validation