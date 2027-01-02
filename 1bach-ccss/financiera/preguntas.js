/* Batería de 20 para el examen */
(function(){
var B = K.bat, R = String.raw;
B(1,"El índice de variación de una rebaja del 45 % es…",["$$1 - 0,45 = 0,55$$"],"Índice",["$0,55$","$0,45$","$1,45$"],"","¿Qué parte pago?");
B(1,"Unos zapatos cuestan 72 € después de rebajarlos un 20 %. ¿Cuánto costaban?",[R`$$\dfrac{72}{0,8} = 90$$Costaban <b>90 €</b>.`],"Hacia atrás",90,"€","Divide entre el índice.");
B(1,"Un precio sube un 50 % y después baja un 50 %. ¿Qué tanto por ciento ha bajado en total?",[R`$$1,5 \cdot 0,5 = 0,75$$Ha bajado un <b>25 %</b>.`],"Encadenados",25,"%","Multiplica los índices.");
B(1,"La luz pasa de 60 € a 69 €. ¿Qué tanto por ciento ha subido?",[R`$$\dfrac{69}{60} = 1,15$$Un <b>15 %</b>.`],"Hallar el %",15,"%","Final entre inicial.");
B(1,"El número índice de un producto con base 2020 es 130 en 2025. Eso quiere decir que…",["En 2020 vale 100: ha subido un 30 %."],"Número índice",["cuesta un 30 % más que en 2020","cuesta 130 €","cuesta un 130 % más que en 2020"],"","El año base vale 100.");
B(1,"El sueldo sube un 3 % y los precios, un 3 %. El poder de compra…",[R`$$\dfrac{1,03}{1,03} = 1$$`],"IPC",["no cambia","sube un 3 %","sube un 6 %"],"","Divide los índices.");
B(1,"¿Qué tanto por ciento hay que subir un precio que ha bajado un 20 % para que vuelva a ser el de antes?",[R`$$0,8 \cdot I_V = 1$$$$I_V = 1,25$$Un <b>25 %</b>.`],"Volver al precio",25,"%","El producto de los índices es 1.");
B(2,"¿Qué intereses dan 2000 € al 5 % anual de interés simple en 3 años?",[R`$$2000 \cdot 0,05 \cdot 3 = 300$$Dan <b>300 €</b>.`],"Simple",300,"€",R`$C \cdot i \cdot t$`);
B(2,"¿Cuántos euros son 1000 € al 10 % anual compuesto a los 2 años?",[R`$$1000 \cdot 1,1^2 = 1210$$Son <b>1210 €</b>.`],"Compuesto",1210,"€","Multiplica por 1,1 cada año.");
B(2,"Un 12 % anual con pagos trimestrales es, cada trimestre, un…",[R`$$\dfrac{12}{4} = 3$$`],"Periodos",["3 %","1 %","4 %"],"","Hay 4 trimestres en un año.");
B(2,"¿Cuántos periodos hay en 5 años con pagos mensuales?",[R`$$5 \cdot 12 = 60$$Hay <b>60 periodos</b>.`],"Periodos",60,"","12 meses cada año.");
B(2,"La TAE de un 8 % anual con pagos semestrales es…",["$$1,04^2 = 1,0816$$"],"TAE",["8,16 %","8 %","16 %"],"","Un 4 % cada semestre, dos veces.");
B(2,R`Para saber cuándo se triplica un capital al 6 % compuesto hay que resolver…`,["$$C \\cdot 1,06^t = 3C$$"],"Hallar el tiempo",["$1,06^t = 3$","$1,06t = 3$","$1 + 0,06t = 3$"],"","El tiempo está en el exponente.");
B(2,"Un capital a interés compuesto pasa de 100 € a 121 € en 2 años. ¿A qué tanto por ciento anual?",["$$(1 + i)^2 = 1,21$$$$1 + i = 1,1$$Al <b>10 %</b>."],"Hallar el interés",10,"%","Haz la raíz cuadrada.");
B(3,"En un plan de ahorro (capitalización), los ingresos se hacen…",["Al principio de cada periodo: por eso todos producen intereses."],"Capitalización",["al principio de cada periodo","al final de cada periodo","una sola vez"],"","¿Produce intereses el último ingreso?");
B(3,"Se ingresan 100 € hoy y 100 € dentro de un año, al 10 % anual. ¿Cuánto hay dentro de 2 años?",[R`$$100 \cdot 1,1^2 + 100 \cdot 1,1 = 121 + 110 = 231$$Hay <b>231 €</b>.`],"Capitalización",231,"€","El primero está 2 años y el segundo, 1.");
B(3,"Se deben 50 000 € al 6 % anual, con cuotas mensuales. ¿Cuántos euros de la próxima cuota van a intereses?",[R`$$50\,000 \cdot \dfrac{0,06}{12} = 250$$Van <b>250 €</b>.`],"Intereses de la cuota",250,"€","El interés de un mes.");
B(3,"En una hipoteca con cuota fija, según pasa el tiempo…",["Se debe menos, así que hay menos intereses y se quita más deuda."],"Amortización",["se pagan menos intereses y se quita más deuda","se pagan más intereses","todo sigue igual"],"","Los intereses dependen de lo que se debe.");
B(3,"Se piden 1000 € al 10 % anual y se devuelve todo en un solo pago dentro de un año. ¿De cuántos euros es?",[R`$$\dfrac{1000 \cdot 0,1 \cdot 1,1}{1,1 - 1} = 1100$$Es de <b>1100 €</b>.`],"Amortización",1100,"€","Lo que se pide más los intereses.");
B(3,"Un préstamo se devuelve en 48 cuotas de 250 € y se pidieron 10 000 €. ¿Cuántos euros se pagan de intereses?",[R`$$48 \cdot 250 = 12\,000$$$$12\,000 - 10\,000 = 2000$$Se pagan <b>2000 €</b>.`],"Coste del préstamo",2000,"€","Lo que se paga menos lo que se pidió.");
})();
