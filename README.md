# HAHA – Bulletproof Axios Product Catalogue

A responsive product catalogue built with React, Vite, Tailwind CSS, and Axios. This project demonstrates how to make API requests more reliable through centralized error handling, Axios interceptors, automatic retries, and browser network detection.

---

## 1. Project Overview

HAHA is a product catalogue that retrieves products from the DummyJSON API.

Users can explore products, search by product name or brand, and filter products by category.

The main objective of this assignment is to improve API reliability and provide meaningful feedback when requests fail.

### Main Features

- Fetches products from the DummyJSON API using Axios.
- Displays product images, names, descriptions, prices, ratings, and stock.
- Searches products by name, brand, or category.
- Filters products by category.
- Displays loading skeletons while products are loading.
- Handles API errors using a centralized error utility.
- Uses Axios request and response interceptors.
- Adds an Authorization header when a token exists in localStorage.
- Automatically retries eligible failed GET requests.
- Displays errors through a reusable error component.
- Provides a working Try Again button.
- Detects offline and online browser events.
- Displays a responsive offline warning banner.

---

## 2. Technologies Used

| Technology | Purpose |
|---|---|
| React | Building the user interface |
| JavaScript | Application functionality |
| Vite | Development server and build tool |
| Tailwind CSS v4 | Styling and responsive layouts |
| Axios | Making HTTP requests |
| DummyJSON API | Providing product data |
| Git and GitHub | Version control |

---

## 3. Getting Started

### Requirements

Before running the project, make sure you have installed:

- Node.js
- npm
- Git

### Installation

Clone the repository:

```bash
git clone https://github.com/niyomubyeyi150-sudo/Error-Handling-Interceptors-in-Axios.git
```

Navigate into the project directory:

```bash
cd week6-axios-catalogue
```

Install the dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open the local URL displayed in your terminal by Vite.

### Production Build

To create a production build:

```bash
npm run build
```

To preview the production build:

```bash
npm run preview
```

---

## 4. Project Structure

```text
week6-axios-catalogue/
│
├── public/
│
├── screenshots/
│
├── src/
│   ├── api/
│   │   ├── client.js
│   │   ├── errors.js
│   │   └── test-errors.js
│   │
│   ├── components/
│   │   ├── RenderError.jsx
│   │   └── OfflineBanner.jsx
│   │
│   ├── assets/
│   │
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
│
├── index.html
├── package.json
├── package-lock.json
└── README.md
```

---

## 5. API Configuration

The application uses a centralized Axios instance located in:

`src/api/client.js`

The Axios instance is configured with:

- **Base URL:** `https://dummyjson.com`
- **Timeout:** 8000 milliseconds
- **Headers:** JSON content type

Using one shared Axios instance makes it easier to manage requests and responses consistently throughout the application.

### Request Interceptor

The request interceptor performs the following tasks:

1. Logs the HTTP method and request URL during development.
2. Checks localStorage for an authentication token.
3. Adds a Bearer Authorization header when a token is available.
4. Allows the request to continue.

Example:

```javascript
config.headers.Authorization = `Bearer ${token}`;
```

### Response Interceptor

The response interceptor:

1. Returns successful responses.
2. Attaches a user-friendly message to failed requests.
3. Redirects to `/login.html` when a 401 Unauthorized response occurs.
4. Retries eligible failed GET requests.
5. Rejects the request after the maximum retry attempts.

---

## 6. Centralized Error Handling

Error handling is implemented in:

`src/api/errors.js`

The reusable `getErrorMessage()` function translates technical errors into messages that users can understand.

### Supported Error Conditions

| Error condition | User-friendly message |
|---|---|
| Network error | Unable to reach the server. Please check your connection. |
| Timeout | The request took too long. Please try again. |
| 400 – Bad Request | Invalid request. Please check your information. |
| 401 – Unauthorized | Please log in to continue. |
| 403 – Forbidden | You do not have permission to access this resource. |
| 404 – Not Found | The requested resource was not found. |
| 408 – Request Timeout | The request timed out. Please try again. |
| 429 – Too Many Requests | Too many requests. Please try again later. |
| 500 – Internal Server Error | Server error. Please try again later. |
| 502 – Bad Gateway | Server error. Please try again later. |
| 503 – Service Unavailable | Server error. Please try again later. |
| 504 – Gateway Timeout | Server error. Please try again later. |
| Unexpected error | A general unexpected-error message. |

### Reusable Error Component

The application uses:

`src/components/RenderError.jsx`

This component displays:

- A clear error heading.
- A user-friendly error message.
- A Try Again button.

When the user selects Try Again, the application calls the product-fetching function again without requiring a full page refresh.

---

## 7. Automatic Retry with Exponential Backoff

Automatic retry logic is implemented inside the Axios response interceptor.

The application retries eligible failed GET requests when:

- There is no response because of a network error.
- The server returns HTTP 408.
- The server returns HTTP 429.
- The server returns an HTTP 5xx error.

The maximum number of retries is three, in addition to the original request.

### Retry Schedule

| Request | Waiting time |
|---|---:|
| Original request | 0 seconds |
| Retry 1 | 1 second |
| Retry 2 | 2 seconds |
| Retry 3 | 4 seconds |

The exponential backoff calculation is:

```javascript
const delay = 1000 * 2 ** (config.__retryCount - 1);
```

This increases the waiting time between attempts and avoids repeatedly sending requests immediately after a failure.

**Important:** Only GET requests are retried. A 401 response is handled separately and is not retried.

### Testing Retry Behavior

1. Open the application in Chrome.
2. Open Developer Tools using `F12`.
3. Select the Network tab.
4. Open Request conditions.
5. Enable request blocking.
6. Add the following blocking rule:

```text
*dummyjson.com/products*
```

7. Reload the application.
8. Open the Console and observe the retry attempts.
9. Disable the blocking rule.
10. Reload the application and confirm that products load successfully.

---

## 8. Offline Detection

Offline detection is implemented in:

`src/components/OfflineBanner.jsx`

The component uses the browser's `online` and `offline` events.

### How It Works

- When the browser loses its network connection, the offline event displays a red warning banner.
- When the browser reports that the connection has returned, the online event hides the banner.
- Event listeners are removed when the component unmounts.

The banner displays:

**"You are offline. Please check your internet connection."**

### Testing Offline Detection

1. Open Chrome Developer Tools.
2. Select the Network tab.
3. Change the network setting to Offline.
4. Observe the red offline banner.
5. Change the setting back to No throttling.
6. Confirm that the banner disappears.

---


### Testing Tools

The following tools and techniques are used for testing:

- Chrome Developer Tools – Network tab.
- Chrome Developer Tools – Console.
- Request blocking in DevTools.
- Offline network simulation.
- Local error-message test script.

### Test Evidence

All screenshots should be captured from the actual application or browser testing process and stored in the `screenshots/` directory.

The screenshot filenames in the table are the expected names for the evidence files. They should be replaced or matched with the actual screenshots captured during testing.

---

## 10. Testing Error Messages with the Local Script

A local test script is available at:

`src/api/test-errors.js`

Run it using:

```bash
node src/api/test-errors.js
```

The script checks the error-message utility using different error objects, including:

- Unexpected errors.
- Timeout errors.
- 404 responses.
- 401 responses.
- 500 responses.

This provides a simple way to verify that the centralized error utility returns meaningful messages.

---

## 11. Screenshots

The `screenshots/` directory contains visual evidence of the application and its testing process.

Suggested screenshots include:

| Filename | Description |
|---|---|
| `catalogue.png` | Main HAHA product catalogue. |
| `retry-attempts.png` | Console showing exponential backoff retries. |
| `successful-recovery.png` | Successful product requests after restoring network access. |
| `offline-banner.png` | Offline warning banner displayed in the application. |
| `online-restored.png` | Application after returning online. |
| `error-message.png` | Reusable error component displaying a message. |

To display a screenshot in this README, use:

```markdown
![Product catalogue](screenshots/catalogue.png)
```

---

## 12. Learning Outcomes

Through this assignment, I practiced:

1. Creating a reusable Axios instance.
2. Configuring request and response interceptors.
3. Handling HTTP errors and network failures.
4. Creating centralized error messages.
5. Building reusable React error components.
6. Implementing a working retry button.
7. Applying exponential backoff to GET requests.
8. Detecting online and offline browser events.
9. Testing network behavior using Chrome Developer Tools.
10. Building responsive interfaces with React and Tailwind CSS.
11. Documenting application behavior and test evidence.

---

## 13. Conclusion

The HAHA product catalogue demonstrates how Axios can be used to build a more reliable React application.

By centralizing error handling, configuring request and response interceptors, implementing exponential backoff, and detecting offline browser events, the application provides clearer feedback when something goes wrong.

This project helped me understand that handling API requests is not only about retrieving data successfully. It is also about preparing an application to respond appropriately when requests fail.

**Built with React, Axios, Vite, and Tailwind CSS.**