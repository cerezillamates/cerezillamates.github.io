"""letras4a.py : 4.º ESO A, Polinomios: lo que trae la hoja de letras de Mercedes y faltaba (con fracciones, con dos letras y simplificar fracciones). Ya está en la web: no volver a ejecutar."""
from lib import cambia
P='4eso-a/polinomios/datos.js'
cambia(P, r'''Raíces: <b>1, −2 y −3</b>.`]]]]],
 ojo:''', r'''Raíces: <b>1, −2 y −3</b>.`]]]],
 ["Simplificar una fracción", F(["Factorizo arriba y abajo", "Quito los factores iguales"]) + C(["Con números y letras", R`$$\dfrac{15a^3b}{20ab^2} = \dfrac{3a^2}{4b}$$`], ["Con polinomios", R`$$\dfrac{x^2 - 25}{x^2 + 5x} = \dfrac{(x + 5)(x - 5)}{x(x + 5)}$$$$= \dfrac{x - 5}{x}$$`]) + O(R`Se quitan <b>factores</b>, no sumandos: en $\dfrac{x + 5}{x}$ no se va la $x$.`), 0,
  [["Simplificar", ...I("Simplifica:", [[R`$\dfrac{12x^4}{18x^6}$`,R`$\dfrac{2}{3x^2}$`],[R`$\dfrac{x^2 - 6x + 9}{x^2 - 9}$`,R`$\dfrac{(x - 3)^2}{(x + 3)(x - 3)} = \dfrac{x - 3}{x + 3}$`],[R`$\dfrac{2x^2 - 8x}{x^2 - 16}$`,R`$\dfrac{2x(x - 4)}{(x + 4)(x - 4)} = \dfrac{2x}{x + 4}$`]])]]]],
 ojo:''')
cambia(P, r'''["$x^3 - 8x^2 + 16x$","$x(x^2 - 8x + 16) = x(x - 4)^2$"]])]]],''', r'''["$x^3 - 8x^2 + 16x$","$x(x^2 - 8x + 16) = x(x - 4)^2$"]])], ["Con dos letras", R`Saca factor común: $\;12x^3y^2 - 18x^2y^3 + 6x^2y^2$`, [R`Está en los tres: 6, $x^2$ e $y^2$.$$6x^2y^2(2x - 3y + 1)$$`, "El último término sale entero: queda un 1."]]]],''')
cambia(P, r'''[R`$$4x^2 - 12x + 9 - (x^2 - 16)$$`, R`$$4x^2 - 12x + 9 - x^2 + 16$$`, R`$$3x^2 - 12x + 25$$`]]]]],''', r'''[R`$$4x^2 - 12x + 9 - (x^2 - 16)$$`, R`$$4x^2 - 12x + 9 - x^2 + 16$$`, R`$$3x^2 - 12x + 25$$`]], ["Con una fracción", R`Opera y simplifica: $\;\left(\dfrac{1}{2}x - 3\right)(4x + 6) + (x + 5)(x - 5)$`, [R`Todos por todos.$$2x^2 + 3x - 12x - 18 = 2x^2 - 9x - 18$$`, R`Suma por diferencia.$$x^2 - 25$$`, R`$$3x^2 - 9x - 43$$`]]]]],''')
