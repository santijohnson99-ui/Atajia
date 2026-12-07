---
title: "Cómo usar un gestor de contraseñas: guía paso a paso"
description: "Qué es un gestor de contraseñas, qué opciones hay (navegador, sistema, Bitwarden, 1Password, KeePassXC) y cómo empezar con una contraseña maestra y 2FA."
section: dia-a-dia
pubDate: 2026-12-07
draft: false
---

Un gestor de contraseñas es una aplicación que guarda tus claves cifradas y las rellena por ti, de modo que solo tienes que recordar una: la contraseña maestra. Para usarlo, eliges uno, creas una contraseña maestra larga y que solo conozcas tú, importas las contraseñas que ya tienes guardadas, sustituyes poco a poco las repetidas o débiles por otras generadas por la herramienta y activas la [verificación en dos pasos](/negocios/proteger-cuentas-contrasenas-verificacion-dos-pasos). Esta guía explica cada paso y las diferencias entre las opciones más conocidas.

No recomendamos ninguna marca en concreto. Describimos lo que dice la documentación oficial de cada una, consultada en diciembre de 2026. Las funciones y los planes cambian, así que revisa las condiciones actuales antes de decidir.

## Por qué usar un gestor

Los consejos de INCIBE, el Instituto Nacional de Ciberseguridad, insisten en dos ideas básicas: no reutilizar la misma contraseña en varios servicios y evitar claves con datos personales o palabras comunes. Si una web sufre una filtración y tu clave se repite en otras cuentas, el problema se multiplica. Pero recordar decenas de contraseñas largas y distintas es poco realista. De ahí el gestor.

Según INCIBE, estas herramientas guardan las credenciales cifradas tras una contraseña maestra, generan claves robustas y únicas y pueden sincronizarse entre dispositivos. Muchos incluyen avisos sobre contraseñas débiles, repetidas o filtradas, y extensiones para el navegador que rellenan los formularios.

## Tipos de gestores

### Los integrados en el navegador o el sistema

- **Gestor de contraseñas de Google (Chrome).** Según la ayuda de Google, si has iniciado sesión en Chrome las contraseñas se guardan en tu cuenta de Google y se sincronizan entre dispositivos; si no, se quedan en ese dispositivo. Se pueden consultar en passwords.google.com o desde el menú de Chrome, incluye una revisión de contraseñas filtradas, débiles o repetidas, y permite exigir la autenticación del dispositivo (por ejemplo, Windows Hello) antes de ver o rellenar claves.
- **Contraseñas de Apple.** Según [el soporte de Apple](https://support.apple.com/es-es/120758), la app Contraseñas guarda claves, claves de acceso (passkeys), contraseñas de Wi-Fi y códigos de verificación, y se sincroniza con el llavero de iCloud. La app está disponible en versiones recientes de iOS, iPadOS y macOS; en Windows, iCloud para Windows permite usar las contraseñas de iCloud en Chrome o Edge.

**Ventaja:** ya los tienes, son cómodos y no hay nada que instalar. **Inconveniente:** suelen funcionar mejor dentro de su propio ecosistema, y cambiar de uno a otro exige exportar e importar.

### Los dedicados

- **Bitwarden.** Servicio con aplicaciones web, de escritorio, móvil y extensiones de navegador. Su ayuda indica que permite importar datos desde otros gestores y navegadores, entre ellos LastPass, 1Password, Dashlane, Safari, Chrome y Firefox.
- **1Password.** Su [glosario oficial](https://support.1password.com/1password-glossary/) explica que, además de la contraseña de la cuenta, usa una Secret Key de 34 caracteres generada al registrarte, que suele hacer falta para iniciar sesión en un dispositivo nuevo. También genera un Emergency Kit en PDF con los datos de acceso. Tiene guías para importar desde otros gestores, como Bitwarden, Dashlane, KeePass, LastPass o Chrome.
- **KeePassXC.** Según su web oficial, es software libre y de código abierto para Windows, macOS y Linux. Guarda los datos en un archivo cifrado local que puedes almacenar donde quieras, incluida una nube privada o pública, y no incluye sincronización en la nube propia: la web indica que no almacena datos en servidores remotos.

INCIBE distingue entre gestores en línea (sincronizan por los servidores del proveedor; más cómodos, pero con riesgos como filtraciones o vulnerabilidades en la nube) y gestores locales (los datos están en un solo dispositivo; INCIBE los considera más seguros, pero menos prácticos). Elegir uno u otro es un equilibrio entre comodidad y control.

## Paso a paso: tu primera semana con un gestor

### 1. Elige y crea la cuenta o la base de datos

Para un uso familiar sencillo, el gestor del navegador o del sistema que ya usas es un buen punto de partida. Si trabajas con Windows, Mac, Android e iPhone a la vez, valora uno dedicado multiplataforma. Si prefieres que tus datos no salgan de tu equipo, KeePassXC es la opción local, con la responsabilidad de hacer tú las copias de seguridad del archivo.

### 2. Crea una buena contraseña maestra

Es la llave de todo. INCIBE recuerda que ha de ser fuerte pero memorizable. Bitwarden recomienda contraseñas largas, complejas y poco comunes, y para cuentas creadas tras la versión 2023.3.0 exige un mínimo de 12 caracteres.

Un método habitual es una frase larga formada por varias palabras sin relación entre sí, que solo tenga sentido para ti. Evita fechas, nombres, la contraseña de otras cuentas y frases típicas. Eso es criterio general de seguridad, no una regla de ningún gestor.

Aviso importante: Bitwarden indica que su personal no puede ver, recuperar ni restablecer tu contraseña maestra, y que olvidarla puede dejarte sin acceso. Ofrece una pista (que se envía por correo) y, para usuarios Premium, un contacto de emergencia. En 1Password, el Emergency Kit sirve para recuperar el acceso. Guárdalo en un lugar seguro, no en el propio móvil.

### 3. Activa la verificación en dos pasos

Activa el segundo factor en tu gestor, porque protege el acceso aunque alguien averigüe tu contraseña maestra. INCIBE recomienda activarlo siempre que se pueda. Bitwarden destaca como paso crítico guardar el código de recuperación al configurarlo, para no quedarte fuera. En 1Password, la verificación en dos pasos añade un código de seis dígitos al iniciar sesión en un dispositivo nuevo.

### 4. Importa tus contraseñas actuales

El procedimiento varía, pero suele ser así. Con Chrome como origen y Bitwarden como destino, la ayuda de Bitwarden explica que se exporta un archivo CSV desde la configuración del gestor de Chrome y luego se importa desde la web de Bitwarden (Todos los elementos > Importar). Bitwarden avisa de dos cosas: importar el mismo archivo dos veces crea duplicados y conviene borrar el archivo exportado del ordenador al terminar, porque contiene tus claves sin cifrar.

### 5. Sustituye las contraseñas más débiles

No intentes cambiarlas todas el primer día. Empieza por el correo electrónico principal (con él se recuperan otras cuentas), la banca, las redes sociales y las compras en línea. Usa el generador del gestor, que crea claves aleatorias que no tendrás que recordar. Los gestores de Chrome y de Apple tienen revisiones de seguridad que señalan claves débiles, repetidas o filtradas, y te sirven como lista de tareas.

### 6. Instala la extensión o app y revisa el autorrelleno

Para que el gestor funcione de verdad, instala la aplicación en el móvil y la extensión en el navegador. Al iniciar sesión en una web nueva, deja que guarde la credencial. Comprueba que la dirección de la página es la correcta antes de rellenar.

## Un ejemplo práctico

Imagina a alguien con unas cuarenta cuentas y tres contraseñas que va alternando. Decide empezar con el gestor de su navegador y pasar a uno dedicado más adelante.

1. Abre el gestor de contraseñas del navegador y mira la revisión de seguridad. Le aparecen varias claves repetidas.
2. Empieza por cambiar la del correo, usando el generador. Activa la verificación en dos pasos en esa cuenta.
3. Después cambia las del banco y una red social. Cada día, dos o tres.
4. A las dos semanas, decide pasar a un gestor dedicado. Exporta un CSV, lo importa, comprueba que todo está y borra el archivo.
5. Apunta la contraseña maestra en un papel que guarda en casa, no en el móvil.

En un mes, ha dejado de repetir claves sin ningún esfuerzo diario.

## Riesgos y límites

- **Punto único de fallo.** Si alguien consigue tu contraseña maestra y tu segundo factor, accede a todo. Por eso importan ambos.
- **Dependencia de un servicio.** Los gestores en línea dependen de que el proveedor siga funcionando y protegiendo sus servidores. INCIBE señala los riesgos de filtraciones y vulnerabilidades de la nube.
- **Pérdida de acceso.** Si olvidas la maestra y no tienes recuperación, puedes perder todo.
- **El archivo de exportación.** Una exportación en CSV queda sin cifrar. Bórrala.
- **Dispositivo comprometido.** Si tu ordenador tiene malware, el gestor no lo arregla.

## Errores comunes

- Usar como contraseña maestra una que ya usabas en otro sitio.
- No guardar el código de recuperación de la verificación en dos pasos.
- Dejar el archivo de exportación en la carpeta de descargas.
- Importar dos veces el mismo archivo.
- Guardar la maestra en una nota del móvil sin protección.
- Cambiar solo las contraseñas del gestor pero seguir usando la misma en el correo.
- No hacer copias del archivo en gestores locales como KeePassXC.

## Preguntas frecuentes

### ¿Es seguro guardar las contraseñas en el navegador?

Es mejor que repetir una contraseña o apuntarla en un papel a la vista, pero depende de cómo protejas el dispositivo y la cuenta. Google permite exigir la autenticación del dispositivo antes de ver o rellenar claves, y conviene activarla.

### ¿Qué pasa si olvido la contraseña maestra?

Depende del gestor. Bitwarden dice que no puede restablecerla; 1Password habla de un Emergency Kit para recuperar el acceso; en KeePassXC, al ser local, la responsabilidad es tuya. Guarda un método de recuperación antes de necesitarlo.

### ¿Los gestores gratuitos valen?

Varios ofrecen funciones gratuitas, pero los planes y límites cambian con frecuencia. No damos cifras aquí: consulta la web oficial en el momento de decidir.

### ¿Puedo compartir contraseñas con mi familia?

Algunos servicios lo permiten con funciones específicas, a veces de pago. Mira la documentación del gestor que elijas, y evita pasar contraseñas por mensajería.

## Fuentes

- [INCIBE: Gestores de contraseñas, cómo funcionan](https://www.incibe.es/ciudadania/blog/gestores-de-contrasenas-como-funcionan)
- [INCIBE: Gestión de contraseñas seguras](https://www.incibe.es/ciudadania/tematicas/contrasenas-seguras)
- [Bitwarden: Contraseña maestra (ayuda)](https://bitwarden.com/help/master-password/)
- [Bitwarden: Importar desde Chrome, Edge y Chromium (ayuda)](https://bitwarden.com/help/import-from-chrome/)
- [KeePassXC: sitio oficial](https://keepassxc.org/)
- [Google: Gestor de contraseñas de Chrome (ayuda)](https://support.google.com/chrome/answer/95606?hl=es)
