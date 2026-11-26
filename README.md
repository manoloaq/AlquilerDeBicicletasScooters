# Alquiler de Bicicletas y Scooters

Aplicación web sencilla para registrar préstamos de bicicletas y scooters eléctricos y consultar sus métricas de uso.

## Ejecutar localmente

La página carga módulos JavaScript, por lo que debe servirse mediante HTTP en lugar de abrirse directamente como archivo.

1. Inicia un servidor web desde la carpeta del proyecto, por ejemplo:

   ```powershell
   python -m http.server 8000
   ```

2. Abre <http://localhost:8000> en el navegador.

El proyecto incluye los archivos compilados en `dist/`, que son los que carga `index.html`. Si modificas TypeScript, recompílalos con el compilador de TypeScript:

```powershell
tsc -p tsconfig.json
```

## Estructura

- `src/`: código fuente TypeScript.
- `dist/`: JavaScript compilado que utiliza la aplicación.
- `index.html`: página de entrada.
