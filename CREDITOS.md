# Créditos

- Edificios: Dirección General del Catastro (INSPIRE), datos transformados, consulta del 23-12-2026.
- Relieve, LiDAR, alturas de edificios y vegetación (MDS) y ortofoto PNOA: CC BY 4.0 scne.es (Instituto Geográfico Nacional).
- Foto nítida del suelo de todo el término (`data/suelo`, `scripts/suelo.py`): ortofoto de 2024 del Institut Cartogràfic Valencià (© Institut Cartogràfic Valencià, Generalitat; CC BY 4.0), reducida a 1,25 y 2,5 m por punto y con el tono igualado al de la ortofoto PNOA; fuera de la Comunitat Valenciana, PNOA (IGN, CC BY 4.0 scne.es). Límite del término: IGN, CC BY 4.0 scne.es.
- Color de cada parcela en los campos (`scripts/campos_satelite.py`, `scripts/campos_tono.py`): contiene datos modificados de Copernicus Sentinel 2026 (Sentinel-2, 19 de abril, 21 de mayo y 10 de diciembre).
- Aparcamientos y pasos de cebra (`data/marcas.json`): leídos en las ortofotos PNOA de 2024 (IGN, CC BY 4.0 scne.es) y de 2023 del Institut Cartogràfic Valencià (© Institut Cartogràfic Valencià, Generalitat; CC BY 4.0), y completados mirando a mano Google Street View (junio de 2025), del que no se incluye nada.
- Campos cultivados (`data/campos`): parcelas y uso, SIGPAC, © Fondo Español de Garantía Agraria (FEGA), CC BY 4.0, datos transformados, consulta del 28-12-2026; sitio de cada planta, hileras y surcos, leídos en la ortofoto PNOA (IGN, CC BY 4.0 scne.es).
- Calles y lugares: © colaboradores de OpenStreetMap (ODbL).
- Carreteras, caminos y sendas de fuera del pueblo (`data/vias`): trazado de OpenStreetMap (ODbL) y de la red de transporte del IGN (CC BY 4.0 scne.es), con el eje, el ancho y el firme medidos en la ortofoto PNOA (IGN, CC BY 4.0 scne.es). `data/vias` es una base derivada de OpenStreetMap y se ofrece con su misma licencia, ODbL.
- Sitios de las afueras (`data/lejanas/sitio_*`, `src/lejanas/sitio_*.js`): suelo y trazado, sobre la ortofoto de 2024 del Institut Cartogràfic Valencià (© Institut Cartogràfic Valencià, Generalitat; CC BY 4.0), retocada; relieve MDT05 y topónimos (IGN, CC BY 4.0 scne.es); posiciones y nombres de cerros, © OpenStreetMap (ODbL). Los informes consultados van en cada módulo y en `notas/a-sitios.md`.
- Equelite (`src/lejanas/sitio_equelite.js`): pistas, vallas, piscinas y senderos trazados sobre esa misma ortofoto de 2024 (CC BY 4.0 © Institut Cartogràfic Valencià, Generalitat); relieve, MDT05 del IGN (CC BY 4.0 scne.es); la cuenta de pistas, contrastada con el folleto de 2026 de la academia (ferreroacademy.com). Aspecto, visto en fotos de su web y de comunitatvalenciana.com, solo para mirar: ninguna está en el repositorio.
- Portada (data/maqueta.json): versión reducida de esos mismos datos del Catastro, del IGN (relieve y PNOA) y de OpenStreetMap. Código propio.
- Texturas: ambientCG, https://ambientcg.com (CC0 1.0): Bricks059, Bricks075A, PaintedPlaster017, Plaster001, Asphalt031, Concrete034, PavingStones136, Tiles038 y Wood066. Cielo: Poly Haven (CC0).

## Fotos de Wikimedia Commons consultadas como referencia

No hay ninguna foto incluida en el proyecto. Es la lista de fotos de estos edificios que se tuvo a mano al modelarlos;
cada modelo de `src/singulares/` dice en su cabecera cuáles siguió.

| Archivo | Autor | Licencia |
|---|---|---|
| 1889. Iglesia de Santiago.jpg | P. Llorente | Public domain |
| 1900~. Fuente los Burros y Castillo.jpg | Unknown authorUnknown author | Public domain |
| 1920. Castillo de embajadas.jpg | Unknown authorUnknown author | Public domain |
| 1920. Villena. Iglesia de Santa María. Interior.JPG | Unknown authorUnknown author | Public domain |
| 1920. Villena. Iglesia de Santiago. Escudos, calle Ramón y Cajal.JPG | Unknown authorUnknown author | Public domain |
| 1920. Villena. Iglesia de Santiago. Interior.JPG | Unknown authorUnknown author | Public domain |
| 1920. Villena. Palacio Municipal.JPG | Unknown authorUnknown author | Public domain |
| 1920. Villena. Vista, Castillo de la Atalaya.JPG | Unknown authorUnknown author | Public domain |
| 1920. Vista con Santiago, Sta. María, Sta. Bárabara y Castillo.jpg | Unknown authorUnknown author | Public domain |
| 1920~. Castillo de la Atalaya. Vista panorámica (fragmento 1).jpg | Unknown authorUnknown author | Public domain |
| 1920~. Castillo de la Atalaya. Vista panorámica (fragmento 2).jpg | Unknown authorUnknown author | Public domain |
| 1920~. Castillo de la Atalaya. Vista panorámica (fragmento 3).jpg | Unknown authorUnknown author | Public domain |
| 1920~. Castillo de la Atalaya. Vista panorámica.jpg | Unknown authorUnknown author | Public domain |
| 1920~. Postal. Torre de Santa María.jpg | Ss. de Sáez Pto. | Public domain |
| 1924. Plaza de toros. Interior.jpg | F. Martínez Alcover | Public domain |
| 1924. Plaza de toros.jpg | F. Martínez Alcover | Public domain |
| 1924. Villena. Plaza de toros. Corrida inaugural.jpg | Unknown authorUnknown author | Public domain |
| 1924~. Ayuntamiento. Patio.jpg | Unknown authorUnknown author | Public domain |
| 1924~. Ayuntamiento.jpg | Unknown authorUnknown author | Public domain |
| 1924~. Castillo de la Atalaya.jpg | Unknown authorUnknown author | Public domain |
| 1924~. Colegio Salesianos e Iglesia María Auxiliadora.jpg | Unknown authorUnknown author | Public domain |
| 1924~. Iglesia de Santa María. Altar.jpg | Unknown authorUnknown author | Public domain |
| 1924~. Iglesia de Santa María.jpg | Unknown authorUnknown author | Public domain |
| 1924~. Iglesia de Santiago. Verja.jpg | Unknown authorUnknown author | Public domain |
| 1924~. Iglesia de Santiago.jpg | Unknown authorUnknown author | Public domain |
| 1924~. Plaza de Toros.jpg | Unknown authorUnknown author | Public domain |
| 1930. Iglesia María Auxiliadora. Interior.jpg | Unknown authorUnknown author | Public domain |
| 1930~. Plaza de Santiago y Castillo.jpg | Unknown authorUnknown author | Public domain |
| 1930~. Villena. Calle Mayor y Santa María.jpg | Unknown authorUnknown author | Public domain |
| 1930~. Villena. Iglesia de Santiago. Interior.jpg | Unknown authorUnknown author | Public domain |
| 1930~. Villena. Iglesia de Santiago. Puerta lateral.jpg | Unknown authorUnknown author | Public domain |
| 1933. Villena. Calle Mayor y Santa María.jpg | Unknown authorUnknown author | Public domain |
| 1933. Villena. Castillo de la Atalaya. Patio de armas.jpg | Unknown authorUnknown author | Public domain |
| 1933. Villena. Castillo de la Atalaya. Vista.jpg | Unknown authorUnknown author | Public domain |
| 1933. Villena. Castillo de la Atalaya.jpg | Unknown authorUnknown author | Public domain |
| 1933. Villena. Iglesia de Santiago. Fachada.jpg | Unknown authorUnknown author | Public domain |
| 1933. Villena. Palacio Municipal. Fachada.jpg | Unknown authorUnknown author | Public domain |
| 1933. Villena. Plaza de Santiago. Casa Selva.jpg | Unknown authorUnknown author | Public domain |
| 1933. Villena. Vista con Santa María.jpg | Unknown authorUnknown author | Public domain |
| 1933. Villena. Vista con el Castillo de la Atalaya.jpg | Unknown authorUnknown author | Public domain |
| 1933. Vista aérea. Castillo 1.jpg | Unknown authorUnknown author | Public domain |
| 1933. Vista aérea. Castillo 2.jpg | Unknown authorUnknown author | Public domain |
| 1934. Villena. Calle Mayor con Almudín e Iglesia de Santiago.jpg | Unknown authorUnknown author | Public domain |
| 1935. Villena. Castillo de la Atalaya.jpg | Unknown authorUnknown author | Public domain |
| 1936~. Villena. Iglesia de Santa María. Exterior.jpg | Unknown authorUnknown author | Public domain |
| 1936~. Villena. Iglesia de Santa María. Interior 1.jpg | Unknown authorUnknown author | Public domain |
| 1936~. Villena. Iglesia de Santa María. Interior 2.jpg | Unknown authorUnknown author | Public domain |
| 1937~. Villena. Palacio Municipal. Salón de Sesiones (Junta de Enseñanza).jpg | Unknown authorUnknown author | Public domain |
| 1940. Villena. Rabal y Castillo de la Atalaya.jpg | Unknown authorUnknown author | Public domain |
| 1940~. Villena. Castillo de la Atalaya.jpg | Unknown authorUnknown author | Public domain |
| 1944. Villena. Iglesia de Santiago desde el Castillo.jpg | Unknown authorUnknown author | Public domain |
| 2007. Plaza de Santiago.JPG | Enrique Íñiguez Rodríguez (Qoan) | CC BY-SA 3.0 |
| Altar de Santiago.jpg | Qoan (Enrique Íñiguez Rodríguez) | CC BY-SA 3.0 |
| Avda. de la Constitución a la altura de la Plaza de Toros.jpg | Enrique Íñiguez Rodríguez (Qoan) | CC BY-SA 3.0 |
| Ayuntamiento villena.jpg | ? | CC BY 2.5 |
| Cargos castillo.JPG | Ribera | Public domain |
| Casa selva villena.jpg | ? | CC BY 2.5 |
| Castillo Atalaya, desde inicio sendero a salvatierra y mina de los colores.jpg | Antonio Bañón Francés | CC BY-SA 3.0 |
| Castillo Atalaya, desde inicio sendero a salvatierra y mina de los colores2.jpg | Antonio Bañón Francés | CC BY-SA 3.0 |
| Castillo Salvatierra.jpg | Antonio Bañón Francés | CC BY-SA 3.0 |
| Castillo atalaya villena.jpg | ? | CC BY-SA 2.5 |
| Castillo de Salvatierra desde Villena.jpg | Enrique Íñiguez Rodríguez (Qoan) Credit information This work was created by Enrique Íñiguez (Qoan). You are free to use | CC BY-SA 4.0 |
| Castillo de la Atalaya, visto desde Las Cruces.JPG | Antonio Bañón Francés | CC BY-SA 3.0 |
| Castillo de la Atalaya. Aspillera 1.jpg | Enrique Íñiguez Rodríguez (Qoan) Credit information This work was created by Enrique Íñiguez (Qoan). You are free to use | CC BY-SA 4.0 |
| Castillo de la Atalaya. Aspillera 2.jpg | Enrique Íñiguez Rodríguez (Qoan) Credit information This work was created by Enrique Íñiguez (Qoan). You are free to use | CC BY-SA 4.0 |
| Castillo de la Atalaya. Capilla de la Virgen de las Nieves 1.jpg | Enrique Íñiguez Rodríguez (Qoan) Credit information This work was created by Enrique Íñiguez (Qoan). You are free to use | CC BY-SA 4.0 |
| Castillo de la Atalaya. Capilla de la Virgen de las Nieves 2.jpg | Enrique Íñiguez Rodríguez (Qoan) Credit information This work was created by Enrique Íñiguez (Qoan). You are free to use | CC BY-SA 4.0 |
| Castillo de la Atalaya. Capilla de la Virgen de las Nieves 3.jpg | Enrique Íñiguez Rodríguez (Qoan) Credit information This work was created by Enrique Íñiguez (Qoan). You are free to use | CC BY-SA 4.0 |
| Castillo de la Atalaya. Capilla de la Virgen de las Nieves 4.jpg | Enrique Íñiguez Rodríguez (Qoan) Credit information This work was created by Enrique Íñiguez (Qoan). You are free to use | CC BY-SA 4.0 |
| Castillo de la Atalaya. Capilla de la Virgen de las Nieves 5.jpg | Enrique Íñiguez Rodríguez (Qoan) Credit information This work was created by Enrique Íñiguez (Qoan). You are free to use | CC BY-SA 4.0 |
| Castillo de la Atalaya. Capilla de la Virgen de las Nieves. Panel.jpg | Enrique Íñiguez Rodríguez (Qoan) Credit information This work was created by Enrique Íñiguez (Qoan). You are free to use | CC BY-SA 4.0 |
| Castillo de la Atalaya. Capilla de la Virgen de las Nieves. Pozo 1.jpg | Enrique Íñiguez Rodríguez (Qoan) Credit information This work was created by Enrique Íñiguez (Qoan). You are free to use | CC BY-SA 4.0 |
| Castillo de la Atalaya. Capilla de la Virgen de las Nieves. Pozo 2.jpg | Enrique Íñiguez Rodríguez (Qoan) Credit information This work was created by Enrique Íñiguez (Qoan). You are free to use | CC BY-SA 4.0 |
| Castillo de la Atalaya. Cueva.jpg | Enrique Íñiguez Rodríguez (Qoan) | CC BY-SA 3.0 |
| Castillo de la Atalaya. Cuevas bajo el muro N.jpg | Enrique Íñiguez Rodríguez (Qoan) | CC BY-SA 3.0 |
| Castillo de la Atalaya. Desde Plaza Santa Bárbara.jpg | Enrique Íñiguez Rodríguez (Qoan) | CC BY-SA 3.0 |
| Castillo de la Atalaya. Desde la plaza de San Antón.JPG | Enrique Íñiguez Rodríguez (Qoan) | CC BY-SA 3.0 |
| Castillo de la Atalaya. Grafitos.jpg | Qoan (Enrique Íñiguez Rodríguez) | CC BY-SA 3.0 |
| Castillo de la Atalaya. Patio de armas 1.jpg | Enrique Íñiguez Rodríguez (Qoan) Credit information This work was created by Enrique Íñiguez (Qoan). You are free to use | CC BY-SA 4.0 |
| Castillo de la Atalaya. Patio de armas 2.jpg | Enrique Íñiguez Rodríguez (Qoan) Credit information This work was created by Enrique Íñiguez (Qoan). You are free to use | CC BY-SA 4.0 |
| Castillo de la Atalaya. Patio de armas 3.jpg | Enrique Íñiguez Rodríguez (Qoan) Credit information This work was created by Enrique Íñiguez (Qoan). You are free to use | CC BY-SA 4.0 |
| Castillo de la Atalaya. Patio de armas 4.jpg | Enrique Íñiguez Rodríguez (Qoan) Credit information This work was created by Enrique Íñiguez (Qoan). You are free to use | CC BY-SA 4.0 |
| Castillo de la Atalaya. Patio de armas 5.jpg | Enrique Íñiguez Rodríguez (Qoan) Credit information This work was created by Enrique Íñiguez (Qoan). You are free to use | CC BY-SA 4.0 |
| Castillo de la Atalaya. Patio de armas 6.jpg | Enrique Íñiguez Rodríguez (Qoan) Credit information This work was created by Enrique Íñiguez (Qoan). You are free to use | CC BY-SA 4.0 |
| Castillo de la Atalaya. Patio de armas y Torre del homenaje.jpg | Enrique Íñiguez Rodríguez (Qoan) Credit information This work was created by Enrique Íñiguez (Qoan). You are free to use | CC BY-SA 4.0 |
| Castillo de la Atalaya. Primera sala. Cúpula almohade.jpg | Qoan (Enrique Íñiguez Rodríguez) | CC BY-SA 3.0 |
| Castillo de la Atalaya. Puerta de entrada.jpg | Enrique Íñiguez Rodríguez (Qoan) | CC BY-SA 3.0 |
| Castillo de la Atalaya. Rabal y Polígono de Bulilla.jpg | Enrique Íñiguez Rodríguez (Qoan) Credit information This work was created by Enrique Íñiguez (Qoan). You are free to use | CC BY-SA 4.0 |
| Castillo de la Atalaya. Rabal y Santa María.jpg | Enrique Íñiguez Rodríguez (Qoan) Credit information This work was created by Enrique Íñiguez (Qoan). You are free to use | CC BY-SA 4.0 |
| Castillo de la Atalaya. Torre del Homenaje y cuevas.jpg | Enrique Íñiguez Rodríguez (Qoan) | CC BY-SA 3.0 |
| Castillo de la Atalaya. Torre del Homenaje.jpg | Enrique Íñiguez Rodríguez (Qoan) Credit information This work was created by Enrique Íñiguez (Qoan). You are free to use | CC BY-SA 4.0 |
| Castillo de la Atalaya. Torre del homenaje.JPG | Enrique Íñiguez Rodríguez (Qoan) | CC BY-SA 3.0 |
| Castillo de la Atalaya. Torres NE.jpg | Enrique Íñiguez Rodríguez (Qoan) | CC BY-SA 3.0 |
| Castillo de la Atalaya. Torreón NE.JPG | Enrique Íñiguez Rodríguez (Qoan) | CC BY-SA 3.0 |
| Castillo de la Atalaya. Villena. Alicante.jpg | Beatriz Sirvent from Gandia, España | CC BY-SA 2.0 |
| Castillo de la atalaya de Villena.jpg | José Luis Filpo Cabana | CC BY-SA 4.0 |
| Castillo der Villena.jpg | David | CC BY 2.0 |
| Castillo villena.JPG | Ribera | Public domain |
| Castillo y ermita de Santa Bárbara.jpg | Unknown authorUnknown author | Public domain |
| CastilloDeVillena3.jpg | ? | CC BY-SA 3.0 |
| Detalle de la plaza de toros de villena.JPG | Qoan (Enrique Íñiguez Rodríguez) | CC BY-SA 3.0 |
| Escudo del frontón del Ayuntamiento.JPG | Qoan (Enrique Íñiguez Rodríguez) | CC BY-SA 3.0 |
| Escudo del tercer piso del Ayuntamiento.JPG | Qoan (Enrique Íñiguez Rodríguez) | CC BY-SA 3.0 |
| Esgrafiados de la segunda sala del castillo de la Atalaya.JPG | Qoan (Enrique Íñiguez Rodríguez) | CC BY-SA 3.0 |
| Frontón del Ayuntamiento de Villena.JPG | Qoan (Enrique Íñiguez Rodríguez) | CC BY-SA 3.0 |
| Iglesia de Santa María y Castillo de Villena.jpg | https://www.flickr.com/photos/rudeworks/ | CC BY-SA 2.0 |
| Iglesia de Santiago. Altar desde los pies.jpg | Enrique Íñiguez Rodríguez (Qoan) | CC BY-SA 3.0 |
| Iglesia de Santiago. Cubierta.jpg | Enrique Íñiguez Rodríguez (Qoan) | CC BY-SA 3.0 |
| Iglesia santiago villena.jpg | ? | CC BY 2.5 |
| Inscripción de prisionero del castillo.JPG | Qoan (Enrique Íñiguez Rodríguez) | CC BY-SA 3.0 |
| Las seis menos veinticinco y sereno en el campanario de la Iglesia Arciprestal de Santiago Apóstol. Villena.jpg | Beatriz Sirvent from Gandia, España | CC BY-SA 2.0 |
| Mahoma en el castillo de Villena.JPG | Qoan (Enrique Íñiguez Rodríguez) | CC BY-SA 3.0 |
| Municipio di Villena 01.JPG | Superchilum | CC BY-SA 4.0 |
| Municipio di Villena 02.JPG | Superchilum | CC BY-SA 4.0 |
| Municipio di Villena 03.JPG | Superchilum | CC BY-SA 4.0 |
| Muro norte del castillo de la Atalaya.JPG | Qoan (Enrique Íñiguez Rodríguez) | CC BY-SA 3.0 |
| Muros del Castillo de Villena.jpg | Qoan (Enrique Íñiguez Rodríguez) | CC BY-SA 3.0 |
| Oficina de turismo.JPG | Enrique Íñiguez Rodríguez (Qoan) | CC BY-SA 3.0 |
| Palacio Municipal. Patio 1.JPG | Enrique Íñiguez Rodríguez (Qoan) | CC BY-SA 3.0 |
| Palacio Municipal. Patio 2.JPG | Enrique Íñiguez Rodríguez (Qoan) | CC BY-SA 3.0 |
| Palacio municipal de Villena en 1908.jpg | Editorial Arco | Public domain |
| Patio del ayuntamiento.JPG | Qoan (Enrique Íñiguez Rodríguez) | CC BY-SA 3.0 |
| Plaza de Santiago. Ayuntamiento.jpg | Enrique Íñiguez Rodríguez (Qoan) | CC BY-SA 3.0 |
| Plaza de Santiago. Casa de la Cultura.JPG | Enrique Íñiguez Rodríguez (Qoan) | CC BY-SA 3.0 |
| Plaza de Santiago. Oficina de turismo.JPG | Enrique Íñiguez Rodríguez (Qoan) | CC BY-SA 3.0 |
| Plaza de Toros. Obras de reforma.jpg | Enrique Íñiguez Rodríguez (Qoan) | CC BY-SA 3.0 |
| Plaza de armas del Castillo de la Atalaya.JPG | Qoan (Enrique Íñiguez Rodríguez) | CC BY-SA 3.0 |
| Plaza de toros de Villena (2).jpg | ? | Public domain |
| Rosetón grabado en la pared del castillo.JPG | Qoan (Enrique Íñiguez Rodríguez) | CC BY-SA 3.0 |
| Santa María Villena lateral.jpg | Qoan (Enrique Íñiguez Rodríguez) | CC BY-SA 3.0 |
| Santa María en 1890~.jpg | Unknown authorUnknown author | Public domain |
| Santa María y Rabal 1.jpg | Qoan (Enrique Íñiguez Rodríguez) | CC BY-SA 3.0 |
| Santa María y Rabal 2.JPG | Qoan (Enrique Íñiguez Rodríguez) | CC BY-SA 3.0 |
| Santa maria villena.jpg | ? | CC BY-SA 2.5 |
| Santiago de Villena desde la Calle Mayor.jpg | Qoan (Enrique Íñiguez Rodríguez) | CC BY-SA 3.0 |
| Sierra de la Villa. Castillo de Salvatierra desde Villa Ángeles.JPG | Enrique Íñiguez Rodríguez (Qoan) | CC BY-SA 3.0 |
| Sierra de la Villa. Castillo de Salvatierra durante la puesta de sol.jpg | Qoan (Enrique Íñiguez Rodríguez) | CC BY-SA 3.0 |
| Sierra de la Villa. Villena. Castillo de la Atalaya 1.jpg | Enrique Íñiguez Rodríguez (Qoan) Credit information This work was created by Enrique Íñiguez (Qoan). You are free to use | CC BY-SA 4.0 |
| Sierra de la Villa. Villena. Castillo de la Atalaya 2.jpg | Enrique Íñiguez Rodríguez (Qoan) Credit information This work was created by Enrique Íñiguez (Qoan). You are free to use | CC BY-SA 4.0 |
| Torre del homenaje del castillo de la atalaya.jpg | Qoan (Enrique Íñiguez Rodríguez) | CC BY-SA 3.0 |
| Villena desde el castillo.JPG | Qoan (Enrique Íñiguez Rodríguez) | CC BY-SA 3.0 |
| Villena. Calle de José Zapater y Castillo.JPG | Enrique Íñiguez Rodríguez (Qoan) | CC BY-SA 3.0 |
| Villena. Calsa Selva (Museo del Festero).JPG | Enrique Íñiguez Rodríguez (Qoan) | CC BY-SA 3.0 |
| Villena. Centro de recepción y castillo de la Atalaya.JPG | Enrique Íñiguez Rodríguez (Qoan) | CC BY-SA 3.0 |
| Villena. Centro. Desde el Castillo de la Atalaya.jpg | Qoan (Enrique Íñiguez Rodríguez) | CC BY-SA 3.0 |
| Villena. Iglesia de María Auxiliadora.JPG | Enrique Íñiguez Rodríguez (Qoan) | CC BY-SA 3.0 |
| Villena. Iglesia de Santiago 1.jpg | Enrique Íñiguez Rodríguez (Qoan) Credit information This work was created by Enrique Íñiguez (Qoan). You are free to use | CC BY-SA 4.0 |
| Villena. Iglesia de Santiago 2.jpg | Enrique Íñiguez Rodríguez (Qoan) Credit information This work was created by Enrique Íñiguez (Qoan). You are free to use | CC BY-SA 4.0 |
| Villena. Iglesia de Santiago. Campanario BN.jpg | Enrique Íñiguez Rodríguez (Qoan) Credit information This work was created by Enrique Íñiguez (Qoan). You are free to use | CC BY-SA 4.0 |
| Villena. Iglesia de Santiago. Escudo de Villena.jpg | Enrique Íñiguez Rodríguez (Qoan) Credit information This work was created by Enrique Íñiguez (Qoan). You are free to use | CC BY-SA 4.0 |
| Villena. Iglesia de Santiago. Escudos restaurados.jpg | Qoan (Enrique Íñiguez Rodríguez) | CC BY-SA 3.0 |
| Villena. Iglesia de Santiago. Gárgola 1.jpg | Enrique Íñiguez Rodríguez (Qoan) Credit information This work was created by Enrique Íñiguez (Qoan). You are free to use | CC BY-SA 4.0 |
| Villena. Iglesia de Santiago. Gárgola 2.jpg | Enrique Íñiguez Rodríguez (Qoan) Credit information This work was created by Enrique Íñiguez (Qoan). You are free to use | CC BY-SA 4.0 |
| Villena. Iglesia de Santiago. Placa.jpg | Enrique Íñiguez Rodríguez (Qoan) Credit information This work was created by Enrique Íñiguez (Qoan). You are free to use | CC BY-SA 4.0 |
| Villena. Iglesia de Santiago. Portada central.jpg | Enrique Íñiguez Rodríguez (Qoan) Credit information This work was created by Enrique Íñiguez (Qoan). You are free to use | CC BY-SA 4.0 |
| Villena. Iglesia de Santiago. Portada lateral.jpg | Enrique Íñiguez Rodríguez (Qoan) Credit information This work was created by Enrique Íñiguez (Qoan). You are free to use | CC BY-SA 4.0 |
| Villena. Iglesia de Santiago. Reloj de sol 2.jpg | Enrique Íñiguez Rodríguez (Qoan) Credit information This work was created by Enrique Íñiguez (Qoan). You are free to use | CC BY-SA 4.0 |
| Villena. Iglesia de Santiago. Reloj de sol.jpg | Enrique Íñiguez Rodríguez (Qoan) Credit information This work was created by Enrique Íñiguez (Qoan). You are free to use | CC BY-SA 4.0 |
| Villena. Mercado Medieval. Castillo de la Atalaya.jpg | Enrique Íñiguez Rodríguez (Qoan) | CC BY-SA 3.0 |
| Villena. Oficina de turismo.jpg | Enrique Íñiguez Rodríguez (Qoan) Credit information This work was created by Enrique Íñiguez (Qoan). You are free to use | CC BY-SA 4.0 |
| Villena. Palacio Municipal. Escudo bordado.jpg | Enrique Íñiguez Rodríguez (Qoan) Credit information This work was created by Enrique Íñiguez (Qoan). You are free to use | CC BY-SA 4.0 |
| Villena. Palacio Municipal. Fachada 1.jpg | Enrique Íñiguez Rodríguez (Qoan) Credit information This work was created by Enrique Íñiguez (Qoan). You are free to use | CC BY-SA 4.0 |
| Villena. Palacio Municipal. Fachada 2.jpg | Enrique Íñiguez Rodríguez (Qoan) Credit information This work was created by Enrique Íñiguez (Qoan). You are free to use | CC BY-SA 4.0 |
| Villena. Palacio Municipal. Fachada 3.jpg | Enrique Íñiguez Rodríguez (Qoan) Credit information This work was created by Enrique Íñiguez (Qoan). You are free to use | CC BY-SA 4.0 |
| Villena. Palacio Municipal. Frontón 2.jpg | Enrique Íñiguez Rodríguez (Qoan) Credit information This work was created by Enrique Íñiguez (Qoan). You are free to use | CC BY-SA 4.0 |
| Villena. Palacio Municipal. Frontón. Detalle. Angelote.jpg | Enrique Íñiguez Rodríguez (Qoan) Credit information This work was created by Enrique Íñiguez (Qoan). You are free to use | CC BY-SA 4.0 |
| Villena. Palacio Municipal. Frontón. Detalle. Centro.jpg | Enrique Íñiguez Rodríguez (Qoan) Credit information This work was created by Enrique Íñiguez (Qoan). You are free to use | CC BY-SA 4.0 |
| Villena. Palacio Municipal. Frontón. Detalle. Parte izquierda.jpg | Enrique Íñiguez Rodríguez (Qoan) Credit information This work was created by Enrique Íñiguez (Qoan). You are free to use | CC BY-SA 4.0 |
| Villena. Palacio Municipal. Frontón. Detalle. Sireno.jpg | Enrique Íñiguez Rodríguez (Qoan) Credit information This work was created by Enrique Íñiguez (Qoan). You are free to use | CC BY-SA 4.0 |
| Villena. Palacio Municipal. Frontón. Escudo.jpg | Enrique Íñiguez Rodríguez (Qoan) Credit information This work was created by Enrique Íñiguez (Qoan). You are free to use | CC BY-SA 4.0 |
| Villena. Palacio Municipal. Frontón. León pisciforme.jpg | Enrique Íñiguez Rodríguez (Qoan) Credit information This work was created by Enrique Íñiguez (Qoan). You are free to use | CC BY-SA 4.0 |
| Villena. Palacio Municipal. Frontón.jpg | Enrique Íñiguez Rodríguez (Qoan) Credit information This work was created by Enrique Íñiguez (Qoan). You are free to use | CC BY-SA 4.0 |
| Villena. Palacio Municipal. Placa 1627 2.jpg | Enrique Íñiguez Rodríguez (Qoan) Credit information This work was created by Enrique Íñiguez (Qoan). You are free to use | CC BY-SA 4.0 |
| Villena. Palacio Municipal. Placa 1627.jpg | Enrique Íñiguez Rodríguez (Qoan) Credit information This work was created by Enrique Íñiguez (Qoan). You are free to use | CC BY-SA 4.0 |
| Villena. Palacio Municipal. Placa 1926 2.jpg | Enrique Íñiguez Rodríguez (Qoan) Credit information This work was created by Enrique Íñiguez (Qoan). You are free to use | CC BY-SA 4.0 |
| Villena. Palacio Municipal. Placa 1926.jpg | Enrique Íñiguez Rodríguez (Qoan) Credit information This work was created by Enrique Íñiguez (Qoan). You are free to use | CC BY-SA 4.0 |
| Villena. Palacio Municipal. Placa 2.jpg | Enrique Íñiguez Rodríguez (Qoan) Credit information This work was created by Enrique Íñiguez (Qoan). You are free to use | CC BY-SA 4.0 |
| Villena. Palacio Municipal. Placa.jpg | Enrique Íñiguez Rodríguez (Qoan) Credit information This work was created by Enrique Íñiguez (Qoan). You are free to use | CC BY-SA 4.0 |
| Villena. Palacio Municipal. Portada.jpg | Enrique Íñiguez Rodríguez (Qoan) Credit information This work was created by Enrique Íñiguez (Qoan). You are free to use | CC BY-SA 4.0 |
| Villena. Palacio Municipal. Tercer piso. Escudo.jpg | Enrique Íñiguez Rodríguez (Qoan) Credit information This work was created by Enrique Íñiguez (Qoan). You are free to use | CC BY-SA 4.0 |
| Villena. Panel de la plaza de Santiago. Plano. Detalle.jpg | Enrique Íñiguez Rodríguez (Qoan) Credit information This work was created by Enrique Íñiguez (Qoan). You are free to use | CC BY-SA 4.0 |
| Villena. Panel de la plaza de Santiago. Plano.jpg | Enrique Íñiguez Rodríguez (Qoan) Credit information This work was created by Enrique Íñiguez (Qoan). You are free to use | CC BY-SA 4.0 |
| Villena. Plaza de Santiago. Cruz Roja.JPG | Enrique Íñiguez Rodríguez (Qoan) | CC BY-SA 3.0 |
| Villena. Plaza de Santiago. Oficina de Turismo.JPG | Enrique Íñiguez Rodríguez (Qoan) | CC BY-SA 3.0 |
| Villena. Plaza de Toros. Coso 1.JPG | Enrique Íñiguez Rodríguez (Qoan) | CC BY-SA 3.0 |
| Villena. Plaza de Toros. Coso 2.JPG | Enrique Íñiguez Rodríguez (Qoan) | CC BY-SA 3.0 |
| Villena. Plaza de Toros. Gradas y cúpula 1.JPG | Enrique Íñiguez Rodríguez (Qoan) | CC BY-SA 3.0 |
| Villena. Plaza de Toros. Gradas, cúpula y coso 1.JPG | Enrique Íñiguez Rodríguez (Qoan) | CC BY-SA 3.0 |
| Villena. Plaza de Toros. Gradas, cúpula y coso 2.JPG | Enrique Íñiguez Rodríguez (Qoan) | CC BY-SA 3.0 |
| Villena. Plaza de Toros. Pirámide 1.JPG | Enrique Íñiguez Rodríguez (Qoan) | CC BY-SA 3.0 |
| Villena. Plaza de Toros. Pirámide 3.JPG | Enrique Íñiguez Rodríguez (Qoan) | CC BY-SA 3.0 |
| Villena. Plaza de Toros. Pirámide 4.JPG | Enrique Íñiguez Rodríguez (Qoan) | CC BY-SA 3.0 |
| Villena. Plaza de Toros. Pirámide. Desde el interior.JPG | Enrique Íñiguez Rodríguez (Qoan) | CC BY-SA 3.0 |
| Villena. Plaza de Toros. Puerta grande 1..JPG | Enrique Íñiguez Rodríguez (Qoan) | CC BY-SA 3.0 |
| Villena. Plaza de Toros. Puerta grande 1.JPG | Enrique Íñiguez Rodríguez (Qoan) | CC BY-SA 3.0 |
| Villena. Plaza de Toros. Puerta grande 2.JPG | Enrique Íñiguez Rodríguez (Qoan) | CC BY-SA 3.0 |
| Villena. Primera manzana y Castillo.JPG | Enrique Íñiguez Rodríguez (Qoan) | CC BY-SA 3.0 |
| Virgen de las Virtudes en Santiago.JPG | Enrique Íñiguez Rodríguez (Qoan) | CC BY-SA 3.0 |

## Contenedores y fincas de la avenida de la Constitución
- Contenedores: modelados a partir de fotos de Daniel Capilla (Wikimedia Commons, CC BY-SA 4.0). Son modelos habituales en España; los de envases, papel y vidrio no consta que sean los de Villena. El de resto (y, por parecido, el orgánico) sigue el que se ve en una foto de fachada del Catastro de hacia 2015.
- Fincas `constitucion_*`: planta del Catastro y altura del IGN. Las fotos de fachada del Catastro solo sirvieron de referencia y no se incluyen.

## Pintura de la calzada
- El eje y el sentido de cada calle son de OpenStreetMap (ODbL) y el ancho sale del Catastro. La posición exacta de cada paso de cebra es una estimación (los cruces de las calles principales), no un dato.

## Teatro Chapí
Modelo propio. Planta del Catastro, alturas y cubiertas del IGN. Fotos usadas solo como referencia (Wikimedia Commons, no se incluyen): Superchilum (2014, CC BY-SA 4.0), Enrique Íñiguez Rodríguez «Qoan» (2007 y 2010, CC BY-SA 3.0), Joanbanjo (maqueta, CC BY-SA 3.0) y F. Martínez Alcover (h. 1930, dominio público). Las fachadas laterales y parte de la trasera son inventadas.

## Ferrocarril, estación y autovía A-31
Trazado de OpenStreetMap (ODbL), relieve del IGN (CC BY 4.0) y huellas del Catastro. Aspecto de la estación, andenes, catenaria, tren y bocas del túnel a partir de fotos de Enrique Íñiguez Rodríguez «Qoan» (Wikimedia Commons, 2006-2019, CC BY-SA 3.0 y 4.0), que no se incluyen. Señales, vallas, coches, interior del túnel y fachada de la estación hacia el pueblo son inventados.

Vías de fuera del pueblo y estación Villena AV (`data/tren`, `src/tren_dibujo.js`, `src/tren_estacion.js`): trazado de OpenStreetMap (ODbL) corregido con la ortofoto; rasante, del MDT05; taludes, puentes, planta de la estación y color de la tierra, de la ortofoto PNOA (IGN, CC BY 4.0 scne.es). Alturas y fachadas de la estación, forma de los puentes, catenaria y vallas: supuestas, sin foto a pie de calle.

## Parques y plazas (`src/singulares/parque_*.js`)
Medidos sobre la ortofoto PNOA del IGN (junio de 2024, CC BY 4.0) y las alturas de su modelo de superficies. Aspecto del Paseo Chapí, las Malvas, María Auxiliadora, Puerta de Almansa y Comunidad Valenciana a partir de fotos de Wikimedia Commons (2006-2017), que no se incluyen; cada archivo dice cuáles y qué está inventado.

## Tráfico y gente (`src/vida.js`)
Código propio. La idea de reciclar coches y peatones alrededor del jugador viene de [Slop New York](https://github.com/mrdoob/slop-newyork), de Mr.doob (licencia MIT). La barra de carga por pasos (`src/cargando.js`) está adaptada del mismo proyecto.

La gente (`src/persona.js`, `src/persona_ropa.js`, `src/andares.js`, `src/vecinos.js`): las tablas de perfiles del cuerpo, los tubos de anillos, los pesos por hueso y la deformación de mujer, el paso con los pies clavados, la idea de sacar a cada persona de un número y los colores empaquetados están adaptados de Slop New York (`js/pedestrians.js`, licencia MIT, texto completo en «Carga por barrios»). Los niveles de detalle, la cara, el pelo, las manos, la ropa y sus pliegues, lo que llevan, sentarse y los gestos son propios. Son personas inventadas: ninguna está sacada de una persona real ni de una foto.

## Conducción, mando y pantalla táctil (`src/coche.js`, `src/choque.js`, `src/mandos.js`)
Adaptado de [Slop New York](https://github.com/mrdoob/slop-newyork), de Mr.doob: `js/controllers.js` y `js/cameras.js` (conducción y cámara), `js/building-collision.js` (choques), `js/gamepad-controls.js` y `js/touch-controls.js` (entradas). Licencia MIT; el texto completo está más abajo, en «Carga por barrios».

## Coches (`src/car.js`, `src/car_forma.js`, `src/car_modelos.js`, `src/car_pintura.js`, `src/flota.js`)
Forma, tablas de medidas, interior, llantas y pintura adaptadas de [Slop New York](https://github.com/mrdoob/slop-newyork), de Mr.doob (`js/cars.js` y `js/vehicles.js`, licencia MIT, texto completo en «Carga por barrios»), con siete modelos encogidos a medidas europeas. No copian ningún coche ni marca. La flota es código propio.

## Sierra, comarca y horizonte (`src/sierra.js`)
Relieve MDT05, MDT25 y MDT200, vegetación del LiDAR (MDS normalizado) y ortofoto PNOA, todo del Instituto Geográfico Nacional, CC BY 4.0 scne.es.

## Fachadas del centro (`src/fichas/`)
Modeladas mirando la foto de fachada del Catastro de cada edificio. Las fotos no se incluyen ni se redistribuyen. Muchos bajos y traseras son aproximados: cada ficha lo dice.
Bodega Las Virtudes, piscina municipal y resto de `especiales_condomina`: además, ortofoto PNOA y alturas del MDS (IGN, CC BY 4.0 scne.es) y plantas del Catastro. Cada archivo dice qué es supuesto.

## Suelos

- Pasos de peatones, stop, cedas y nombres de parques y colegios: © colaboradores de OpenStreetMap (ODbL).
- Medianas, aceras anchas y rayados de la avenida de la Constitución norte: trazados sobre la ortofoto PNOA (IGN, CC BY 4.0 scne.es).
- Qué baldosa lleva cada manzana, los parches, grietas, tapas, flechas y líneas de aparcamiento son inventados.

## Estación y autovía

- Fotos de referencia (no incluidas): Enrique Íñiguez Rodríguez «Qoan», Wikimedia Commons: estación de Villena con niebla (2019, CC BY-SA 4.0); estación y almacenes (2007, 2010) y autovía (2006, 2008), CC BY-SA 3.0.

## Avenida de la Constitución norte, rotondas de Celada y Miguel Hernández, gasolinera y templo de Tambor de Granaderos
- Bordillos, medianas, pintura, plazas, árboles y plantas: trazados sobre la ortofoto PNOA (vuelos de 2017, 2021 y 2024) y el LiDAR de 2023, IGN, CC BY 4.0 scne.es. Carril bici, pasos y paradas: © colaboradores de OpenStreetMap (ODbL). Plantas de edificios: Catastro.
- Fachadas, arbolado y farolas: fotos de fachada del Catastro (2015), solo como referencia; no se incluyen.
- Hojas, cortezas, copas y estampas lejanas de los árboles: dibujadas por nuestro propio código (`src/arboles_forma.js`, `scripts/arboles.mjs`), sin fotos ni modelos de otros. El tono de la tierra y el rumbo de los surcos salen de la ortofoto PNOA, IGN, CC BY 4.0 scne.es.
- Avenida norte y Fuente del Lotero: además, consultas puntuales a la vista de calle, a mano y solo como referencia; no se ha guardado, calcado ni incluido ninguna imagen. El nombre de la fuente lo dio un vecino.
- La gasolinera va sin marca ni logotipo.

## Calle Escalona, Mercado Municipal y pista del recinto ferial
- Medidas: Catastro, ortofoto PNOA y modelo de superficies del IGN (CC BY 4.0 scne.es); calles de OpenStreetMap (ODbL).
- Calle Escalona: colores y fachadas según las fotos del Catastro de las fincas vecinas, solo como referencia.
- Mercado Municipal: la entrada sigue una foto de prensa de elperiodic.com (14-12-2023), sin licencia libre, vista solo como referencia y no incluida.

## Colegios, La Cábila, Quevedo, explanada del museo y cruce de María Auxiliadora
- Medidas: Catastro, ortofoto PNOA y modelo de superficies del IGN (CC BY 4.0 scne.es).
- Aspecto, solo como referencia y sin incluir ninguna imagen: fotos de fachada del Catastro; webs de los centros (portal.edu.gva.es) y de la comparsa (morosnuevos.com); prensa (Aquí Medios de Comunicación, Alicante Plaza); «Entrada tercer instituto Villena.JPG» (Wikimedia Commons, 2009, CC BY-SA 3.0); tres vistas facilitadas por el usuario para el cruce, y consultas puntuales a la vista de calle en Quevedo y el museo.

## Edificios especiales del centro, Ferriz y El Rabal
- Medidas: Catastro, ortofoto PNOA y modelo de superficies del IGN (CC BY 4.0 scne.es).
- Aspecto, solo como referencia y sin incluir ninguna imagen: fotos de fachada del Catastro y fotos de Enrique Íñiguez Rodríguez «Qoan» en Wikimedia Commons: Ermita San José de Villena (2009) y Casa Mergelina (2009), CC BY-SA 3.0; Ermita de San Antón y su portada (2017), CC BY-SA 4.0.

## Carga por barrios (`src/barrios.js`)
La cola de carga por distancia viene de [Slop New York](https://github.com/mrdoob/slop-newyork) (`js/buildings.js`), con esta licencia:

```
MIT License

Copyright (c) 2026 Mr.doob

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

## Huecos de tierra del casco (src/singulares/tierra_resto.js)
- Contornos, rayas, árboles y mobiliario fijo: trazados sobre la ortofoto PNOA 2024 (IGN, CC BY 4.0 scne.es) y la Ortofoto 2023, CC BY 4.0 © Institut Cartogràfic Valencià, Generalitat.
- Aspecto a pie: consultas sueltas en Google Street View, solo como referencia; no se guarda ni se incluye ninguna imagen. Lo inventado se dice en la cabecera del archivo.

## Entrada norte (rotondas, CV-81 y naves)
Trazado, marcas y jardines medidos sobre la ortofoto PNOA; relieve (`data/entrada.json`) y perfil de las naves (`data/entrada-naves.json`) del LiDAR PNOA 2023 y el MDT05, Instituto Geográfico Nacional, CC BY 4.0 scne.es. Contorno de las naves: Dirección General del Catastro (INSPIRE). Ejes, sentidos y destinos: © colaboradores de OpenStreetMap (ODbL). El texto del seto de la rotonda sur es una deducción y el centro de la rotonda norte está sin identificar.

## Sureste: A-31, El Regajo, naves, gasolineras y restaurantes (`src/sureste.js`, `src/singulares/*_sureste.js`, `riesma.js`)
- Relieve MDT05, ortofoto PNOA, alturas y vegetación de los MDS normalizados: Instituto Geográfico Nacional, CC BY 4.0 scne.es.
- Calles, caminos, sentidos y nueve edificios que faltan en el Catastro: © colaboradores de OpenStreetMap (ODbL).
- Plantas, número de plantas, piscinas y parcelas: Dirección General del Catastro.
- Las fachadas de los dos restaurantes y de las gasolineras se modelaron mirando su foto de fachada del Catastro (2015), que no se incluye. Sin marcas; el nombre de Riesma va en letras sencillas.
- Situación de Riesma: coordenadas de gastroranking.es, que coinciden con el restaurante de OpenStreetMap. Solo se usó la situación.

## Ampliación del este y polideportivo (`src/este.js`, `src/singulares/polideportivo.js`)

- Relieve MDT05, alturas del MDS (edificación y vegetación) y ortofoto PNOA: Instituto Geográfico Nacional, CC BY 4.0 scne.es. `data/este.jpg` es un recorte de la ortofoto.
- Calles, caminos y cierre del recinto: © colaboradores de OpenStreetMap (ODbL). Plantas de los edificios: Dirección General del Catastro (INSPIRE).
- Foto de referencia, no incluida: «Villena. Polideportivo», Enrique Íñiguez Rodríguez «Qoan» (2011), Wikimedia Commons, CC BY-SA 3.0.
- Inventado: caras laterales y trasera del pabellón, tribuna por dentro, mobiliario y el agua de las piscinas (en la ortofoto están vacías).
- Edificios que faltaban (data/casas_faltan.json): cartografía catastral INSPIRE, edificios y parcelas (D.G. del Catastro), y altura del modelo de superficies normalizado del IGN (CC BY 4.0 scne.es). Donde el Catastro no trae el edificio, el contorno está trazado sobre la ortofoto; plantas, patios y fachadas son estimación.

## Cementerio municipal (src/singulares/cementerio.js)
- Planta, árboles y aparcamiento: trazados sobre la ortofoto PNOA 2024 (IGN, CC BY 4.0 scne.es) y la Ortofoto 2023, CC BY 4.0 © Institut Cartogràfic Valencià, Generalitat. Alturas y terreno: MDS normalizado y MDT05 del IGN, CC BY 4.0 scne.es.
- Aspecto de la entrada: consulta a mano en Google Street View, solo como referencia; no se incluye ninguna imagen. Lo supuesto se dice en la cabecera del archivo.

## Rutas guiadas (`src/paradas.js`)
Textos escritos para el juego a partir de estas páginas, consultadas el 24-12-2026. Turismo Comunitat Valenciana es la web oficial de la Generalitat; Turismo Villena, la del Ayuntamiento.
- Castillo. «Fortaleza de origen almohade, de finales del siglo XII»: [Turismo Comunitat Valenciana](https://www.comunitatvalenciana.com/es/alacant-alicante/villena/monumentos/castillo-la-atalaya-o-de-los-pacheco). «Las tropas de Jaime I tuvieron que asediarla tres veces para tomarla»: [Wikipedia](https://es.wikipedia.org/wiki/Castillo_de_la_Atalaya).
- Santa María. «Se levantó en el siglo XVI sobre la antigua mezquita mayor» y «fue la iglesia del Rabal, el barrio de fuera de las murallas»: [Turismo Comunitat Valenciana](https://www.comunitatvalenciana.com/es/alacant-alicante/villena/monumentos/iglesia-parroquial-de-santa-maria-6); lo mismo en [Wikipedia](https://es.wikipedia.org/wiki/Iglesia_de_Santa_María_(Villena)).
- Santiago. «Se construyó entre los siglos XIV y XVI y es monumento nacional desde 1931» y «dentro tiene doce columnas en espiral, algo muy raro en España»: [Turismo Comunitat Valenciana](https://www.comunitatvalenciana.com/es/alacant-alicante/villena/experiencias/iglesia-arcedianal-de-santiago-de-villena). «Edificada entre los siglos XIV y XVI» lo dice también [Turismo Villena](https://turismovillena.com/portfolio/iglesia-arcedianal-de-santiago/), con el mismo texto; [Wikipedia](https://es.wikipedia.org/wiki/Iglesia_de_Santiago_(Villena)), que cita a Soler García (2002), pone el comienzo en el XIV y el aspecto actual en el XVI (consultadas el 25-12-2026).
- Teatro Chapí. «Está dedicado al compositor Ruperto Chapí, hijo de Villena» y «la primera piedra se puso en 1914 y se inauguró el 5 de diciembre de 1925»: [Wikipedia](https://es.wikipedia.org/wiki/Teatro_Chapí).
- Plaza de toros. «Se inauguró en 1924, en estilo neomudéjar, y Ernest Hemingway la visitó en 1959»: [Turismo Villena](https://turismovillena.com/portfolio/plaza-plurifuncional/). «Desde la gran reforma de 2011 la cubre una cúpula»: [Turismo Comunitat Valenciana](https://www.comunitatvalenciana.com/es/alacant-alicante/villena/monumentos/plaza-de-toros-4) (Turismo Villena da 2010 para el cambio a recinto cubierto).
- Santuario de las Virtudes. «Se levantó en el siglo XV» y «su Virgen es la patrona de Villena desde finales de ese siglo»: L. Hernández Alcaraz, «Documentos gráficos inéditos del Santuario de Ntra. Sra. de las Virtudes de Villena», Bilyana 6 (2024-2025). Las distancias del paseo por la CV-812 están medidas en el juego.

## Modo Vencejo (src/vencejo/)
- Física, modelo, choques y cámara propios, sin archivos descargados. La idea de volar hacia donde mira la cámara es la de BirdGame, de «BirdGame Contributors» (github.com/lifeart/birdgame, MIT, © 2026); no se ha copiado su código.
- data/vencejo_alturas.json: alturas medidas sobre los edificios ya dibujados en este juego (scripts/vencejo_alturas.mjs).

## Conservatorio, terraza de la plaza del Teatro y pabellón
Páginas consultadas el 25-12-2026, solo como referencia: ninguna de sus fotos se guarda, se incluye ni se usa como textura.
- Puerta del conservatorio (`src/singulares/teatro_chapi.js`): que se entra por la calle San Francisco lo dicen [Cultura](https://www.villena.es/cultura/) y la [secretaría del conservatorio](https://www.villena.es/conservatorio/secretaria/), Ayuntamiento de Villena. El sitio exacto lo señaló un vecino; la forma de la puerta es supuesta.
- Bajo y terraza (`src/singulares/terraza_mqr.js`, `src/fichas/paseo.mjs`): fotos del local en [su propia web](https://www.mqrvillena.com/el-radiocafe-mas-que-radio-celebra-su-8o-aniversario-como-punto-de-encuentro-en-villena/) y en [Guía de la Radio](http://guiadelaradio.com/mqr-villena-cope-inaugura-unos-nuevos-estudios-que-la-convierten-en-un-radio-cafe). Sin rótulo ni marca en el juego.
- Pabellón del polideportivo (`src/singulares/pabellon_comun.js`, `pabellon_dentro.js`): [foto municipal de la pista](https://www.villena.es/wp-content/uploads/2019/09/pista-pabell%C3%B3n-cubierto-1080x675.jpg) (Ayuntamiento de Villena, 2019) y fotos de prensa de partidos, presentaciones y daños del temporal en El Periódico de Villena (2013 a 2026), entre ellas [«El pabellón cubierto municipal cumple 20 años»](https://elperiodicodevillena.com/el-pabellon-cubierto-municipal-cumple-20-anos-2/), [«El temporal arranca parte de la cubierta del pabellón polideportivo»](https://elperiodicodevillena.com/el-temporal-arranca-parte-de-la-cubierta-del-pabellon-polideportivo/) y [la del segundo pabellón](https://elperiodicodevillena.com/segundo-pabellon-polideportivo-villena/), que sirvió para no confundirlos.

## Entrada sur: cruce de la avenida de Alicante con la carretera de Biar (`src/singulares/entrada_sur.js`, `src/fichas/entrada_sur.mjs`, «cruce sur» en `data/calzadas.json`)
- Bordillos, isletas, pintura, muro, palmeras, setos y cubiertas: medidos en la ortofoto PNOA 2024 (IGN, CC BY 4.0 scne.es). Alturas: MDS del IGN. Plantas: Catastro (INSPIRE). Situación del semáforo: © colaboradores de OpenStreetMap (ODbL).
- Aspecto, solo como referencia y sin incluir ninguna imagen: fotos del anuncio de venta de la nave de la esquina (kasa21.es, febrero de 2026); de la gasolinera, dos fotos de prensa de elperiodic.com (19-5-2025); de la avenida, elperiodicodevillena.com (10-12-2019).
- Escudo del muro: dibujo propio y sencillo hecho en código a partir de su descripción (Wikipedia, «Escudo de Villena»). No se ha encontrado foto del muro: sitio y tamaño del escudo y altura del muro son supuestos, y va sin texto.

## Carretera pueblo-Las Virtudes (`src/lejanas/cv812*.js`, `src/lejanas/ejes.js`, `data/lejanas/cv812_*`)
- Relieve MDT05, alturas del MDS (edificación y vegetación) y ortofoto PNOA (`data/lejanas/cv812_*.webp` son recortes reducidos): Instituto Geográfico Nacional, CC BY 4.0 scne.es.
- Plantas y número de pisos: Dirección General del Catastro. Trazado de partida: © colaboradores de OpenStreetMap, ODbL; el eje se ha corregido midiendo sobre la ortofoto.
- Ventanas, hitos, carteles y detalle del paso del AVE son supuestos.

## La Zafra y la CV-656 (`src/lejanas/{lazafra,zafra_monte,v656_*}.js`, `data/lejanas/{lazafra,zafra_monte,v656_*}.*` y la mitad de levante de `data/lejanas/fondo.*`)
Relieve (MDT05 y MDT25), MDS de edificación y vegetación y ortofoto PNOA: Instituto Geográfico Nacional, CC BY 4.0 scne.es. Plantas y pisos de las casas: Dirección General del Catastro (INSPIRE). Caminos, trazado del enlace de Fontanares y de la CV-656 (centrado sobre la ortofoto), árboles monumentales y nombre: © OpenStreetMap (ODbL). Hitos y carteles, supuestos. Nombre de la calle: CartoCiudad (IGN). Nombre de la ermita y su espadaña de ladrillo: Wikipedia en español («La Zafra»), solo como dato. Sin fotos de calle: fachadas y portada de la ermita, supuestas.

Repaso de 2026 (firmes, tapias, árboles y cuerpos que faltaban en el valle: `scripts/lazafra_repaso.py`, `scripts/termino_faltan.json`): ortofoto de 2024 del Institut Cartogràfic Valencià, CC BY 4.0 Generalitat, y MDS normalizado del IGN, CC BY 4.0 scne.es. Datos transformados.

## La Encina y la A-31 (`src/lejanas/laencina.js`, `src/lejanas/autovia.js`, `src/lejanas/a31*.js`, `src/lejanas/fondo.js`, `data/lejanas/{laencina,a31_*,fondo}.*`)
- Relieve MDT05, MDT25 y MDT200, alturas del MDS (edificación y vegetación) y ortofoto PNOA (los `.webp` son recortes reducidos): Instituto Geográfico Nacional, CC BY 4.0 scne.es.
- Plantas y número de pisos: Dirección General del Catastro (INSPIRE). Calles, vías, estación, iglesia, placa giratoria, pasos superiores y árboles monumentales: © colaboradores de OpenStreetMap, ODbL. El eje de la autovía se ha medido sobre la ortofoto.
- Aspecto actual, solo como referencia y sin incluir ninguna imagen: Vanesa García López de Andújar, «El poblado ferroviario de La Encina» (X Congreso Internacional de Historia Ferroviaria, 2026, CC BY 4.0) y, con Á. López Sabater y X. Laumain, «El histórico poblado ferroviario de La Encina» (ICOMOS, 2022, CC BY-NC-SA); ficha de La Encina en ERIH; ortofoto de 2024 del Institut Cartogràfic Valencià, CC BY 4.0 Generalitat.
- Vagones, biondas, pilas de los pasos, carteles y el sitio exacto del mobiliario del paseo son supuestos y genéricos.

## Colonia de Santa Eulalia y la A-31 hacia Alicante (`src/lejanas/{santaeulalia,colonia,eulalia_via,fondosur,a31s*}.js`, `data/lejanas/{santaeulalia,fondosur,a31s_*}.*`)
- Relieve MDT05, MDT25 y MDT200, alturas del MDS (edificación y vegetación) y ortofoto PNOA (los `.webp` son recortes reducidos): Instituto Geográfico Nacional, CC BY 4.0 scne.es. Las plantas de los edificios de Sax y las tapias se han medido sobre la ortofoto.
- Plantas del lado de Villena: Dirección General del Catastro (INSPIRE). Calles, vía del tren, enlace y edificios del lado de Sax: © colaboradores de OpenStreetMap, ODbL. Los ejes de las carreteras se han corregido sobre la ortofoto.
- Descripción de cada edificio y nombres: Decreto 18/2016 del Consell, que declara la colonia Bien de Interés Cultural (BOE-A-2016-2817).
- Aspecto actual, solo como referencia y sin incluir ninguna imagen: fotografías publicadas por valenciabonita.es (2020), alicanteplaza.es, valenciaplaza.com y elespanol.com (2022). Texturas y relieves propios, dibujados en código; los escudos del palacio van lisos.
- Sin foto y aproximados: el teatro y la fábrica de harinas por fuera (del decreto), la tienda, la almazara, la casita de la Cadena, los anejos, el color de las casas que no salen en las fotos, los carteles de la carretera y la especie de los árboles.

## Las Virtudes (`src/lejanas/virtudes.js`, `data/lejanas/virtudes.*`)
- Relieve MDT05, alturas del MDS (edificación y vegetación) y ortofoto PNOA (`data/lejanas/virtudes.webp` es un recorte reducido): Instituto Geográfico Nacional, CC BY 4.0 scne.es.
- Plantas y número de pisos: Dirección General del Catastro (INSPIRE). Calles, estanque, fuentes, mesas y Chopo de La Virgen: © colaboradores de OpenStreetMap (ODbL). Anchos del asfalto, pasos de cebra, explanada y arbolado: medidos sobre la ortofoto PNOA.
- Aspecto del santuario, solo como referencia y sin incluir ninguna imagen: fotografías de Turismo Villena (turismovillena.com) y los planos y fotografías de L. Hernández Alcaraz, «Documentos gráficos inéditos del Santuario de Ntra. Sra. de las Virtudes de Villena», Bilyana 6 (2024-2025), pp. 56-75. Molduras, cotas de forjados y peldaños son aproximados.
- Las casas, sus fachadas, tapias, aceras y farolas son genéricas: no retratan ninguna vivienda. Sin fotografía de la Fuente del Chopo, su muro y sus caños son supuestos.
## Sedes y recintos de las comparsas (La Guarida, La Troya, La Troyica y fachadas)
- Direcciones de las sedes: Junta Central de Fiestas (juntacentral.com), morosycristianosvillena.com y webs de las comparsas. Portales: CartoCiudad (IGN). Plantas: Catastro (INSPIRE).
- Contornos de los patios, casco del barco, pistas, escenarios y arbolado: medidos en la ortofoto PNOA (IGN, CC BY 4.0 scne.es).
- Aspecto, solo como referencia y sin incluir ninguna imagen: crónicas y serie de sedes de dia4quefuera.es (2018 y 2023) y webs de las comparsas (comparsadeestudiantes.es, morosnuevos.com, bandomarroqui.com, marinoscorsarios.com, andalucesvillena.com, maserosvillena.com). Texturas propias, dibujadas en código; sin escudos, emblemas ni letreros.
## Vallas, muros y setos de las casas de las afueras
- Por dónde van (`data/cierres`): trazados a ojo sobre la Ortofoto 2024, CC BY 4.0 © Institut Cartogràfic Valencià, Generalitat. Alto, material y sitio de casi todos los portones, supuestos. Donde la foto no deja verlo, por los recintos del SIGPAC, © Fondo Español de Garantía Agraria (FEGA), CC BY 4.0, datos transformados, consulta del 29-12-2026.
