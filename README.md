# React Forms
## Types
### HTML Form w/tailwindcss (a.k.a Uncontrolled Form)
- Just using pure HTML validation

```html
    <input
      type="password"
      id="password"
      placeholder="******"
      className="border border-gray-700 rounded px-4 py-2 w-full shadow"
      required
      minLength={6}
    />
```

### React Controlled Form
- Two Way Binding
    1. value attr
        ```html
        value={email}
        ```

    2. onChange event
        ```html
        onChange={(e)=>setEmail(e.target.value)}
        ```

- Stop Form Submission
    ```js
    const handleSubmit = (e) => {
        e.preventDefault()
        console.log("inside handleSubmit");
     }
    ```

### React Hook Form
```bash
npm install react-hook-form
```

```js
  const {register} = useForm()

  <input {...register("email")} />
```

### React Hook Form w/Zog
---
## Commit History
1. Scaffolding Done
1. Delete Extra Code
1. Run application & check console for errors
1. install tailwindcss
    ``` bash
        npm install tailwindcss @tailwindcss/vite
    ```
    1. added `tailwindcss(),` to vite config
    1. imported tailwind in index.css
1. Created BasicForm component and added to App component
1. Added tailwindcss classes to HTML
1. Linked from state to value
1. Linked from value to state
1. Stop form submission to prevent screen refresh
1. Handled reset functionality
1. Create basic version of React Hook Form
1. Set up two-way binding using {register}
1. Set up handleSubmit w/console.log --> ERROR
