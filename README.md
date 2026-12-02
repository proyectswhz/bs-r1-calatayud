# Portfolio Personal (BS-R1)

Proyecto de portfolio personal desarrollado con React y Bootstrap como parte de las prácticas del módulo. La aplicación muestra información profesional, habilidades técnicas, proyectos destacados y enlaces de contacto de forma responsive.

## Tecnologías utilizadas

- React
- Vite
- Bootstrap 5
- JavaScript (ES6+)

## Estructura del proyecto

El código se organiza de forma modular dividiendo la interfaz en componentes y separando los datos ficticios en un archivo independiente:

- `src/data/portfolioData.js`: Contiene los arrays de datos para habilidades, proyectos y redes sociales.
- `src/components/Navbar.jsx`: Barra de navegación fija con enlaces de ancla a cada sección.
- `src/components/Hero.jsx`: Cabecera de presentación con foto de perfil, nombre y descripción.
- `src/components/Skills.jsx`: Sección que recorre las habilidades y las muestra mediante barras de progreso de Bootstrap.
- `src/components/ProjectCard.jsx`: Componente reutilizable para renderizar cada tarjeta de proyecto.
- `src/components/Footer.jsx`: Pie de página con enlaces a redes y año actual calculado dinámicamente.

## Instalación y ejecución

1. Clonar el repositorio:
   git clone [<URL-del-repositorio>](https://github.com/proyectswhz/bs-r1-calatayud.git)

2. Entrar en la carpeta del proyecto:
   cd bs-r1-calatayud

3. Instalar las dependencias con pnpm:
   pnpm install

4. Iniciar el servidor de desarrollo:
   pnpm dev

## Decisiones de diseño y maquetación

Se han utilizado las utilidades del sistema de diseño de Bootstrap (rejilla flexbox, contenedores responsive y espaciados mediante clases m-_ y p-_) para evitar escribir CSS manual innecesario. El diseño se adapta automáticamente a dispositivos móviles, tablets y pantallas de escritorio.
