---
title: "Proteger tus cuentas: contraseñas seguras y verificación en dos pasos"
seoTitle: "Contraseñas seguras y verificación en dos pasos"
description: "Frases de paso, gestor de contraseñas, 2FA con app o llave de seguridad y passkeys: qué recomiendan INCIBE y NIST y cómo activarlo en Google y Microsoft."
section: negocios
pubDate: 2026-12-07
draft: false
---

Para proteger tus cuentas de trabajo necesitas tres cosas: una contraseña larga y única para cada servicio (mejor una frase de paso que una palabra rara con símbolos), un [gestor de contraseñas](/dia-a-dia/como-usar-un-gestor-de-contrasenas-guia-paso-a-paso) que las recuerde por ti y una verificación en dos pasos activada, preferiblemente con una aplicación autenticadora, una llave de seguridad o una passkey antes que con SMS. Con eso cubres la mayoría de los ataques habituales contra autónomos y pequeños negocios: contraseñas reutilizadas, filtradas o robadas mediante engaño. Esta guía te explica qué recomiendan las fuentes oficiales y cómo activarlo en Google y Microsoft.

## Qué dicen ahora las recomendaciones

Las pautas sobre contraseñas han cambiado. Conviene distinguir las fuentes y su fecha:

- **INCIBE** (ciudadanía) aconseja usar contraseñas de al menos entre 8 y 10 caracteres, cuanto más largas mejor, no reutilizarlas, usar un gestor de contraseñas y activar la verificación en dos pasos siempre que sea posible. Su página actual todavía sugiere cambiar las contraseñas cada cierto tiempo, por ejemplo cada seis meses.
- **NIST** (organismo de estándares de Estados Unidos, referencia internacional) publicó la revisión 4 de su guía SP 800-63B. Indica que una contraseña que sea el único factor debe tener al menos 15 caracteres, y que solo en autenticación multifactor puede bajar a 8. También establece que los servicios no deben imponer reglas de composición (mayúsculas, símbolos obligatorios) ni cambios periódicos obligatorios: solo hay que cambiarla si hay indicios de que se ha comprometido. Además pide comprobar las nuevas contraseñas contra listas de contraseñas conocidas o filtradas y permitir gestores de contraseñas y pegar.
- **CCN-CERT** (Centro Criptológico Nacional) recoge en su guía de buenas prácticas BP/01, de 2017, recomendaciones similares a las clásicas: no reutilizar, usar gestor y activar el doble factor. Es un documento antiguo, de modo que se queda atrás en algunos puntos, como la rotación periódica.

Si ves dos consejos que se contradicen, como cambiar la contraseña cada seis meses o no cambiarla salvo sospecha, la lectura prudente es esta: no hace falta rotarlas por calendario si son largas, únicas y las guarda un gestor, pero cámbialas de inmediato si te avisan de una filtración o sospechas de un acceso ajeno.

## Frases de paso: largas, memorables y tuyas

Una frase de paso es una contraseña formada por varias palabras o una oración. Es larga, fácil de recordar para ti y difícil de adivinar. Algunas pautas:

1. Usa cuatro o más palabras sin relación evidente, o una oración inventada por ti.
2. Evita datos personales previsibles: nombres de familiares, fechas de nacimiento, el nombre de tu negocio.
3. No uses citas famosas, letras de canciones ni refranes conocidos.
4. Añadir un número o un símbolo está bien, pero lo que de verdad aporta seguridad es la longitud.

Reserva las frases de paso para lo que debas recordar de memoria: la contraseña maestra del gestor y el acceso al ordenador. Para todo lo demás, deja que el gestor genere contraseñas aleatorias.

## Gestor de contraseñas

Un gestor guarda tus credenciales cifradas detrás de una sola contraseña maestra y puede generar contraseñas únicas. Según INCIBE, reduce la necesidad de memorizar, aunque advierte de que los gestores en la nube resultan más expuestos a ataques que los locales. Para un autónomo, lo importante es:

- Elegir uno con buena reputación y mantenerlo actualizado.
- Proteger la cuenta del gestor con verificación en dos pasos.
- Guardar el código de recuperación en un lugar seguro y fuera de línea.
- Si compartes accesos con un colaborador, no compartas una contraseña por correo ni mensajería: usa las opciones de compartición del gestor o cuentas individuales.

Los navegadores también incluyen gestores. Valen más que repetir contraseñas, pero la recomendación de CCN-CERT es limitar el uso de recordar contraseñas del navegador y valorar herramientas especializadas.

## Verificación en dos pasos: qué método elegir

La verificación en dos pasos (2FA) exige una segunda prueba además de la contraseña. Aunque alguien consiga tu clave, por ejemplo mediante un [correo de phishing](/dia-a-dia/como-detectar-correo-sms-fraudulento-phishing), no podrá entrar sin ese segundo elemento. Los métodos, de más a menos recomendable:

| Método | Lo que dicen las fuentes |
|---|---|
| Llave de seguridad física o passkey | Google lo señala, junto con las passkeys, como la protección más fuerte frente a la suplantación (phishing). INCIBE destaca que un atacante necesitaría el dispositivo físico |
| Aplicación autenticadora | Genera códigos temporales, funciona sin cobertura y muchas son gratuitas, según INCIBE |
| Notificación en el móvil (por ejemplo, avisos de Google) | Google la considera su opción recomendada |
| SMS o llamada | Los más vulnerables a ataques contra el número de teléfono, según Google; INCIBE desaconseja depender de ellos porque pueden interceptarse |

NIST recoge la misma tendencia: los códigos enviados por SMS o voz se consideran un método restringido, y los autenticadores resistentes al phishing (basados en claves criptográficas) son la opción más segura. Con todo, un SMS es mejor que nada: si es lo único que admite un servicio, actívalo.

Cualquier método tiene un riesgo práctico: perder el móvil. Prepara siempre un plan de recuperación (códigos de respaldo impresos o guardados en el gestor, un segundo método registrado) antes de necesitarlo.

## Passkeys: qué son y cuándo usarlas

Una passkey sustituye a la contraseña. La desbloqueas con tu huella, tu cara o el PIN de tu dispositivo, y no se puede compartir, copiar ni dictar, lo que dificulta el phishing. En Google puedes crearla desde la página de passkeys de tu cuenta; la ayuda oficial indica que solo debes crearlas en dispositivos personales y que una nueva puede tardar hasta siete días en estar disponible para iniciar sesión. Si pierdes el dispositivo, puedes eliminarla desde la misma página, y también desde el gestor de terceros si la guardaste allí.

Las passkeys todavía no las admiten todos los servicios, de modo que combínalas con contraseña y 2FA donde haga falta.

## Cómo activarlo en Google

Según la ayuda de Google, en ordenador:

1. Entra en tu Cuenta de Google, apartado Seguridad e inicio de sesión.
2. En "Cómo inicias sesión en Google", activa la verificación en dos pasos y sigue los pasos.
3. Añade un segundo método más fuerte (llave o passkey, app autenticadora) y no te quedes solo con el SMS.
4. Genera los códigos de respaldo, de 8 dígitos, e imprímelos o guárdalos en el gestor.

Si tu cuenta es de trabajo o de centro educativo, puede que sea el administrador quien deba habilitarlo. Evita marcar "no volver a preguntar" en equipos compartidos.

## Cómo activarlo en Microsoft

Según la ayuda de Microsoft:

1. Inicia sesión en account.microsoft.com/security.
2. Elige "Administrar cómo inicio sesión".
3. En "Seguridad adicional", activa la verificación en dos pasos y sigue el asistente; incluye escanear un código QR con la aplicación autenticadora.
4. Microsoft recomienda tener registradas tres piezas de información de seguridad (por ejemplo, correo y teléfono alternativos) para poder recuperar la cuenta.

Además, la página indica que Microsoft va a retirar el SMS como método en cuentas personales, así que conviene no depender de él (comprueba el estado actual). La página también ofrece una guía para eliminar la contraseña y entrar por otros medios.

## Ejemplo práctico: un gestor de fincas autónomo en una tarde

Imagina (caso ilustrativo) a un autónomo que usa Gmail, un programa de facturación, la banca online y varias herramientas en la nube, y reutiliza la misma contraseña en cuatro de ellas.

1. **Prioridad:** empieza por el correo, porque con él se restablecen las demás cuentas. Activa 2FA y passkey, y crea los códigos de respaldo.
2. **Gestor:** instala un gestor y fija una frase de paso de cinco palabras como contraseña maestra, que memoriza y escribe en papel guardado en casa.
3. **Cambio:** con el gestor, genera contraseñas aleatorias nuevas para el programa de facturación, la banca y las herramientas en la nube, empezando por las cuentas que reutilizan clave.
4. **2FA:** en cada servicio que lo permita, activa una app autenticadora y guarda los códigos de respaldo.
5. **Recuperación:** anota en el gestor qué método usó para cada cuenta y registra un segundo dispositivo.
6. **Revisión:** cada trimestre, abre la sección de seguridad de Google y Microsoft y borra dispositivos y accesos que ya no uses.

## Errores comunes

- **Reutilizar la contraseña del correo en otros servicios.** Si cae una, caen todas.
- **Proteger todo menos el correo.** Quien controla tu correo puede restablecer el resto.
- **Activar la 2FA sin guardar los códigos de respaldo.** Perder el móvil puede dejarte sin acceso.
- **Fiarse de un enlace de "verificación".** Google señala que las passkeys y las llaves resisten mejor el phishing; un código que tecleas en una página fraudulenta, en cambio, puede acabar en manos del atacante.
- **Compartir contraseñas por correo o mensajería.**
- **Apuntar contraseñas en un archivo sin proteger.**

## Preguntas frecuentes

**¿Es seguro un gestor de contraseñas?**
Es mucho más seguro que reutilizar claves, siempre que protejas la contraseña maestra y actives la 2FA. INCIBE señala que los gestores en la nube están más expuestos que los locales, así que elige con criterio.

**¿Tengo que cambiar las contraseñas cada pocos meses?**
NIST indica que no hay que forzar cambios periódicos, solo cuando haya indicios de compromiso. INCIBE mantiene en su página la sugerencia de renovarlas cada cierto tiempo. Lo más sensato es usar claves largas y únicas y cambiarlas ante cualquier sospecha.

**¿El SMS es inútil?**
No: es mejor que no tener segundo factor. Pero es el método más débil de los habituales, así que usa app, llave o passkey cuando puedas.

**¿Qué hago si pierdo el móvil?**
Usa los códigos de respaldo o el segundo método que registraste, y cambia las contraseñas importantes desde otro dispositivo. Por eso conviene preparar la recuperación de antemano.

## Fuentes

- [INCIBE: Gestión de contraseñas seguras](https://www.incibe.es/ciudadania/tematicas/contrasenas-seguras)
- [INCIBE: Asegura tus cuentas de usuario con la autenticación de doble factor](https://www.incibe.es/empresas/blog/asegura-tus-cuentas-usuario-autenticacion-doble-factor)
- [NIST SP 800-63B-4: Digital Identity Guidelines, Authentication and Authenticator Management](https://pages.nist.gov/800-63-4/sp800-63b.html)
- [Ayuda de Cuenta de Google: Activar la verificación en dos pasos](https://support.google.com/accounts/answer/185839)
- [Ayuda de Cuenta de Google: Passkeys](https://support.google.com/accounts/answer/13548313)
- [Soporte de Microsoft: Verificación en dos pasos con tu cuenta Microsoft](https://support.microsoft.com/en-us/help/12408)
