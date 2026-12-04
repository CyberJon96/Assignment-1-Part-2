# skills_list_fe

## Project setup
```
yarn install
```

### Compiles and hot-reloads for development
```
yarn serve
```

### Compiles and minifies for production
```
yarn build
```

### Customize configuration
See [Configuration Reference](https://cli.vuejs.org/config/).

## Backend configuration

The frontend sends API requests to the root of its own origin by default. To use a separate backend, set `VUE_APP_API_BASE_URL` in the Vue CLI build environment and rebuild. For a local Django server, use `http://127.0.0.1:8000`. The original coursework used `buddhajon.pythonanywhere.com`. Set that origin explicitly only if you still control the corresponding backend.
