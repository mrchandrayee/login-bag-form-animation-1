# Login Bag Form Animation

[![Live Demo](https://img.shields.io/badge/Live%20Demo-GitHub%20Pages-blue?style=for-the-badge&logo=github)](https://mrchandrayee.github.io/login-bag-form-animation-1/)
[![HTML](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org) [![CSS](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org) [![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org)
[![License: MIT](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)](./LICENSE)

A runnable front-end recreation of the uploaded video: a small red shopping bag opens into a login card.

## Features
- Animated red bag trigger ("Click to Login")
- Login card open/close transition
- Welcome Back heading and close button
- Email and password fields
- Email format and required-field validation
- Authenticating/loading state
- Success and invalid-credentials feedback
- Escape key closes the form
- Responsive layout and reduced-motion support

## Run locally
No build tools or dependencies required.

```bash
python -m http.server 8000
```

Open http://localhost:8000.

## Demo login
- Email: `demo@example.com`
- Password: `password123`

Any other valid email/password combination displays the invalid credentials message.

## Project files
- `index.html` — login bag and form markup
- `style.css` — card, bag, and transition animations
- `script.js` — open/close, validation, and demo authentication states

## Production note
This is a front-end demo. The credentials are checked in browser JavaScript and are not secure. For production, replace the demo check with a server-side authentication API and never store real passwords in frontend code.

## Extraction note
The video visibly demonstrates the bag-to-login transition, form fields, error feedback, authenticating state, and successful login feedback. This project recreates those visible behaviors. Source lines not legible in the screen recording have been reconstructed, not claimed as a verbatim original source.

## 👨‍💻 Author

**mrchandrayee** · [GitHub](https://github.com/mrchandrayee)

## 📄 License

[MIT License](./LICENSE)
