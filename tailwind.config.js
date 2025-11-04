module.exports = {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            backgroundImage: theme => ({
                'body-pattern': "url('./../css/img/pattern.png')"
            }),
            colors:{
                "azul-claro": "#37bcf9",
                "azul-oscuro":"#0370b9"
            }
        }
    },
    variants: {
        
    }
}