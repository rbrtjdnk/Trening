// Priblizne hodnoty na 100 g: nazov | kcal | bielkoviny | sacharidy | tuky | vlaknina | porcia g | popis porcie | dalsie slova na hladanie
// Riadok s # zacina kategoriu. Jedla su priemer bezneho receptu, skutocny sa moze lisit.
window.KATEGORIE=[];
window.POTRAVINY=`
#Mäso a údeniny
Kuracie prsia, surové|110|23|0|1.5|0|150|porcia
Kuracie prsia, pečené|165|31|0|3.6|0|150|porcia
Kuracie stehno, pečené s kožou|230|25|0|14|0|150|1 stehno
Morčacie prsia, surové|111|24|0|1.2|0|150|porcia
Hovädzie chudé, surové|130|22|0|4.5|0|150|porcia
Hovädzie mleté, surové (15 % tuku)|215|19|0|15|0|150|porcia
Hovädzí steak, pečený|210|28|0|11|0|200|1 steak
Bravčové karé, surové|145|22|0|6|0|150|porcia
Bravčová panenka, surová|115|22|0|2.5|0|150|porcia
Bravčová krkovička, surová|220|17|0|17|0|150|porcia
Vyprážaný kurací rezeň|260|20|14|14|0.8|150|1 rezeň
Šunka, výberová|110|19|1.5|3|0|20|1 plátok
Slanina|400|14|1|38|0|20|1 plátok
Klobása|350|16|2|31|0|100|1 kus
Párky|270|12|2|24|0|50|1 párok
Kuracie stehno, surové bez kože|120|19.5|0|4.5|0|120|1 stehno
Kuracie stehno, surové s kožou|210|17|0|16|0|180|1 stehno
Kuracie stehenné rezne, surové|135|19|0|6.5|0|150|porcia
Kuracie krídla, pečené|265|26|0|18|0|100|3 kusy
Kuracie mleté, surové|145|18|0|8|0|150|porcia
Kuracia pečeň, surová|119|17|0.7|4.8|0|150|porcia
Celé kura, pečené s kožou|235|26|0|14.5|0|200|štvrtka
Morčacie prsia, pečené|150|30|0|3|0|150|porcia
Morčacie stehno, surové|125|19.5|0|5|0|150|porcia
Morčacie mleté, surové|150|19|0|8|0|150|porcia
Kačica, pečená s kožou|335|19|0|28.5|0|250|štvrtka
Hus, pečená s kožou|305|25|0|22|0|250|porcia
Hovädzie mleté, surové (5 % tuku)|135|21|0|5|0|150|porcia
Hovädzie mleté, surové (20 % tuku)|250|17|0|20|0|150|porcia
Hovädzia sviečkovica, surová|140|21.5|0|6|0|200|1 steak
Hovädzia roštenka, surová|170|21|0|9.5|0|200|1 steak
Hovädzie varené|200|30|0|9|0|120|porcia
Hovädzia pečeň, surová|133|20|3.9|3.6|0|150|porcia
Teľacie, surové|110|21|0|2.8|0|150|porcia
Jahňacie, surové|200|18|0|14|0|150|porcia
Králik, surový|136|20|0|5.6|0|150|porcia
Divina (srnčie, jelenie), surová|115|22.5|0|2.5|0|150|porcia|jelen srnka
Bravčové stehno, surové|130|21|0|5|0|150|porcia
Bravčové pliecko, surové|185|18|0|12.5|0|150|porcia
Bravčové mleté, surové|250|17|0|20|0|150|porcia
Mleté mäso miešané, surové|230|18|0|17.5|0|150|porcia
Bravčové karé, pečené|200|28|0|9.5|0|120|porcia
Bravčová krkovička, grilovaná|280|24|0|20.5|0|150|1 plátok
Bravčový bôčik, surový|390|13|0|37.5|0|100|porcia
Bravčové rebierka, pečené|320|24|0|25|0|200|porcia
Údené mäso, varené|210|24|0.5|12.5|0|100|porcia
Šunka kuracia / morčacia|100|19|1.5|2|0|20|1 plátok
Šunka sušená (prosciutto)|240|27|0.3|14.5|0|15|1 plátok
Slaninka anglická|300|15|1|26|0|15|1 plátok
Saláma suchá (malokarpatská, nitran)|450|22|1.5|39.5|0|20|4 kolieska|salam
Saláma mäkká (inovecká, šunková)|260|14|2|21.5|0|20|1 plátok|salam
Chorizo|430|22|2.5|37|0|20|4 kolieska
Jaternica|230|10|15|14.5|0.5|150|1 kus|hurka jaternicka
Krvavnička|250|11|14|16.5|0.5|150|1 kus|hurka krvavnicka
Tlačenka|200|15|1|15|0|80|1 plátok
Klobása na grilovanie|290|14|2|25|0|100|1 kus
Paštéta pečeňová|290|11|4|25.5|0|50|porcia
Sušené mäso (jerky)|300|52|12|4.5|0|25|1 balenie
Oškvarky|560|32|0|48|0|20|porcia
#Ryby a morské plody
Losos, surový|205|20|0|13.5|0|150|porcia
Pstruh, surový|130|20|0|5.5|0|150|porcia
Treska, surová|80|18|0|0.7|0|150|porcia
Tuniak vo vlastnej šťave, scedený|115|26|0|1|0|110|1 konzerva
Tuniak v oleji, scedený|195|27|0|9.5|0|110|1 konzerva
Sardinky v oleji, scedené|210|24|0|12|0|85|1 konzerva
Losos, pečený|215|24|0|13|0|150|porcia
Losos údený|180|22|0.5|10|0|50|porcia
Kapor, surový|127|18|0|5.6|0|150|porcia
Makrela, údená|300|19|0|25|0|100|porcia
Sleď v oleji / matjes|230|16|0|18.5|0|80|porcia
Zubáč, surový|84|19|0|0.7|0|150|porcia
Aljašská treska, surová|75|17|0|0.8|0|150|porcia
Tilapia, surová|96|20|0|1.7|0|150|porcia
Pangasius, surový|80|15|0|2.5|0|150|porcia
Tuniak, čerstvý|130|28.5|0|1.5|0|150|porcia
Rybie prsty, pečené|220|13|20|9.5|1.5|120|4 kusy
Krevety, varené|99|22|0.5|1|0|100|porcia
Kalamáre, surové|92|15.6|3.1|1.4|0|150|porcia
Surimi tyčinky|95|8|13|1|0|60|4 tyčinky|krabie
Sardinky v paradajkovej omáčke|170|17|1.5|10.5|0|125|1 konzerva
#Vajcia a mliečne výrobky
Vajce|143|12.6|0.7|9.5|0|55|1 kus
Vaječný bielok|50|11|0.7|0.2|0|33|1 kus
Mlieko polotučné 1,5 %|46|3.3|4.8|1.5|0|250|1 pohár
Mlieko plnotučné 3,5 %|64|3.3|4.7|3.5|0|250|1 pohár
Jogurt biely 3 %|65|4|5|3|0|150|1 téglik
Grécky jogurt 0 %|57|10|3.8|0.2|0|150|1 téglik
Grécky jogurt 5 %|95|9|3.5|5|0|150|1 téglik
Skyr biely|63|11|4|0.2|0|140|1 téglik
Tvaroh nízkotučný|70|13|3.8|0.4|0|250|1 balenie
Tvaroh polotučný|100|12|3.5|4|0|250|1 balenie
Cottage syr|98|12|2.7|4.5|0|180|1 téglik
Eidam 30 %|265|29|1.5|16|0|20|1 plátok
Eidam 45 %|340|25|1.5|26|0|20|1 plátok
Mozzarella|250|18|1.5|19|0|125|1 kus
Parmezán|400|35|0|29|0|10|1 lyžica
Bryndza|290|19|2|23|0|50|porcia
Hermelín / camembert|310|19|0.5|26|0|60|pol kusa
Balkánsky syr / feta|265|15|2|22|0|50|porcia
Maslo|740|0.7|0.7|82|0|10|1 lyžička
Kyslá smotana 16 %|170|2.8|3.8|16|0|50|2 lyžice
Smotana na varenie 12 %|135|3|4.5|12|0|50|porcia
Vajce varené|155|12.6|1.1|10.6|0|55|1 kus|vajicko
Vajce, žĺtok|322|16|3.6|26.5|0|18|1 kus|zltok
Mlieko nízkotučné 0,5 %|38|3.4|4.9|0.5|0|250|1 pohár
Mlieko bezlaktózové 1,5 %|46|3.3|4.8|1.5|0|250|1 pohár
Kefír|50|3.3|4.2|2|0|250|1 pohár
Cmar|38|3.3|4.2|0.7|0|250|1 pohár
Acidofilné mlieko|60|3.3|4.5|3.2|0|250|1 pohár
Žinčica|45|2|4.5|2.2|0|250|1 pohár
Jogurt ovocný|95|3.5|14|2.7|0.2|150|1 téglik
Skyr ochutený|80|9|10|0.2|0.2|140|1 téglik
Proteínový puding|78|10|6.5|1.5|0.3|200|1 téglik
Tvaroh plnotučný|150|11|3.5|10|0|250|1 balenie
Ochutený tvaroh, termix|170|7|17|8|0.3|90|1 téglik
Ricotta|155|9|4|11.5|0|50|porcia
Mascarpone|400|4.5|4|41|0|30|porcia
Cottage syr light|75|12.5|3|1.5|0|180|1 téglik
Tavený syr|240|11|5|20|0|17|1 trojuholník|syr taveny
Cream cheese, smotanový syr|240|6|4|22.5|0|30|porcia|lucina philadelphia zervé
Gouda 48 %|360|24.5|0.5|29|0|20|1 plátok
Ementál|385|28|0.5|30|0|20|1 plátok
Čedar|405|25|1.5|33.5|0|20|1 plátok|cheddar
Syr s modrou plesňou (niva)|355|20.5|1.5|29.5|0|30|porcia
Mozzarella light|165|20|1.5|9|0|125|1 kus
Parenica údená|310|24|1.5|23|0|50|porcia
Korbáčik|300|23|1.5|22.5|0|40|porcia
Oštiepok|330|25|1.5|25|0|30|porcia
Tvarožný syr (syrčeky)|125|28|1|0.8|0|25|1 kus|olomoucke tvarozky
Halloumi|320|22|2|25|0|80|porcia
Šľahačka 31 %|300|2.3|3.2|31|0|30|porcia|smotana slahacka
Crème fraîche|290|2.5|3|30|0|30|porcia
Sójový nápoj|38|3.2|2|1.9|0.5|250|1 pohár|sojove mlieko
Mandľový nápoj nesladený|14|0.5|0.3|1.1|0.3|250|1 pohár|mandlove mlieko
Ovsený nápoj|45|0.8|7|1.4|0.8|250|1 pohár|ovsene mlieko
Mlieko kondenzované sladené|325|8|55|8|0|20|1 lyžica
#Strukoviny a sója
Tofu|125|13|2|7.5|1|100|porcia
Šošovica, varená|116|9|20|0.4|8|200|porcia
Cícer, varený|164|8.9|27|2.6|7.6|150|porcia
Fazuľa červená, konzerva|100|7|16|0.6|6.5|150|porcia
Šošovica, suchá|340|24|50|1.5|15|70|porcia
Šošovica červená, suchá|345|25|52|1.7|11|70|porcia
Cícer, suchý|360|20|48|6|15|70|porcia
Fazuľa biela, suchá|325|22|44|1.5|17|70|porcia
Fazuľa, varená|120|8.5|17|0.5|7|200|porcia
Hrach, suchý|335|23|48|1.5|16|70|porcia
Hrach, varený|115|8|16|0.4|8|200|porcia
Sójové mäso, suché|335|50|20|3|14|40|porcia|sojove kocky granulat
Edamame|121|12|6|5|5|100|porcia
Tempeh|190|19|8|11|5|100|porcia
Tofu údené|165|17|2|10|1|100|porcia
Seitan, robi|130|23|5|1.8|1.5|100|porcia
#Obilniny a prílohy
Ovsené vločky|370|13|59|7|10|50|porcia
Müsli s orechmi|420|10|60|14|8|50|porcia
Kukuričné lupienky|375|7.5|84|0.9|3|30|porcia
Ryža biela, suchá|355|7|79|0.7|1.3|70|porcia
Ryža biela, varená|130|2.7|28|0.3|0.4|180|porcia
Cestoviny, suché|355|12.5|71|1.5|3|90|porcia
Cestoviny, varené|157|5.8|31|0.9|1.8|220|porcia
Zemiaky, surové|77|2|17|0.1|2.1|200|porcia|krumple svabka
Zemiaky, varené|86|1.8|19|0.1|1.9|200|porcia|krumple svabka
Hranolky, vyprážané|310|3.4|41|15|3.8|150|porcia
Zemiaková kaša|105|2|15|4|1.4|250|porcia
Batáty, surové|86|1.6|20|0.1|3|200|porcia
Pohánka, suchá|343|13|71|3.4|10|70|porcia
Kuskus, suchý|360|12.5|72|1.5|5|70|porcia
Quinoa, suchá|368|14|64|6|7|70|porcia
Bulgur, suchý|345|12|69|1.5|12|70|porcia
Knedľa kysnutá|230|7.5|46|1.5|2|40|1 plátok
Halušky zemiakové, varené|150|4|31|0.8|1.8|250|porcia
Ryža hnedá, suchá|360|7.5|73|2.8|3.5|70|porcia
Ryža hnedá, varená|120|2.7|24.5|1|1.8|180|porcia
Ryža basmati, suchá|350|8.5|77|0.8|1.5|70|porcia
Ryža jazmínová, varená|130|2.7|28.5|0.3|0.4|180|porcia
Cestoviny celozrnné, suché|345|13.5|63|2.5|9|90|porcia
Cestoviny celozrnné, varené|145|6|27|1.1|4|220|porcia
Ryžové rezance, suché|355|6|81|0.6|1.5|70|porcia
Kuskus, varený|120|4|24|0.5|1.6|180|porcia
Bulgur, varený|95|3.2|18|0.4|4.2|180|porcia
Quinoa, varená|120|4.4|20|1.9|2.8|180|porcia
Pohánka, varená|100|3.5|19.5|0.9|2.5|180|porcia
Pšeno, suché|365|11|70|4|6|70|porcia
Jačmenné krúpy, suché|340|9.5|68|1.5|11|60|porcia
Ryžové vločky|360|7|80|1|1.5|50|porcia
Granola|450|9|60|18|7|50|porcia
Pšeničné otruby|275|15.5|25|4.3|42|10|2 lyžice
Krupica pšeničná|350|11|73|1|3|40|porcia
Múka pšeničná hladká|350|10.5|73|1.2|3|100|100 g
Múka celozrnná|335|12.5|60|2.2|10.5|100|100 g
Múka ovsená|375|13|60|7|9|50|porcia
Múka kukuričná, polenta|355|7.5|76|1.5|4|60|porcia
Škrob kukuričný|350|0.3|87|0.1|0.5|10|1 lyžica|solamyl
Strúhanka|360|11.5|72|2.5|4.5|30|porcia
Zemiaky, pečené|125|2.5|23|2.5|2.3|200|porcia|krumple svabka
Zemiaky opekané na oleji|165|2.5|23|7|2.3|200|porcia
Hranolky, pečené v rúre|180|2.8|28|5.5|3|150|porcia
Krokety zemiakové|215|3.5|27|10|2|150|porcia
Americké zemiaky|170|2.5|24|7|2.5|200|porcia
Batáty, pečené|100|2|21|0.5|3.3|200|porcia
Knedľa zemiaková|170|4|36|0.7|1.8|40|1 plátok
Knedľa karlovarská|215|8|33|5.5|1.8|40|1 plátok
Gnocchi zemiakové|160|4|33|0.7|2|200|porcia
Tarhoňa, varená|150|5|29|1|1.6|200|porcia
Dusená ryža s olejom|150|2.7|28|2.8|0.5|180|porcia
#Pečivo
Chlieb ražno-pšeničný|240|8|47|1.3|5|50|1 krajec
Chlieb celozrnný|230|9|41|2.5|8|50|1 krajec
Rožok biely|285|9|57|2.5|2.5|43|1 rožok
Kaiserka|280|9|56|2|2.5|60|1 kus
Toastový chlieb|265|8.5|48|3.5|3.5|25|1 plátok
Tortilla pšeničná|310|8|51|8|3|62|1 kus
Chlieb biely|260|8.5|51|1.5|3|50|1 krajec
Chlieb ražný|215|6|42|1.2|7.5|50|1 krajec
Chlieb kváskový|235|8|47|1|3.5|50|1 krajec
Chlieb proteínový|260|22|10|13|10|40|1 krajec
Chlieb bezlepkový|245|3.5|44|4.5|6|40|1 krajec
Rožok celozrnný|265|10|45|4|7|60|1 kus
Rožok grahamový|275|9.5|51|3|5|60|1 kus
Bageta biela|265|9|54|1.2|2.7|125|pol bagety
Bageta celozrnná|250|10|44|2.5|7|125|pol bagety
Ciabatta|270|9|50|3.5|2.5|100|1 kus
Žemľa na hamburger|285|9|49|5|2.5|60|1 kus
Bagel|265|10.5|51|1.6|2.5|85|1 kus
Pita chlieb|270|9|55|1.2|2.5|60|1 kus
Tortilla celozrnná|295|8.5|44|7.5|7|62|1 kus
Lokša|205|4.5|41|1.8|2.5|70|1 kus
Knäckebrot|350|10|65|2|16|10|1 plátok|krehky chlieb
Ryžové chlebíčky|385|8|81|2.8|3.5|9|1 kus|racio pufovane
Kukuričné chlebíčky|380|7.5|81|2|3.5|7|1 kus|racio pufovane
Vianočka|325|8.5|53|8.5|2|50|1 krajec
Brioška|370|8.5|50|15|2|50|1 kus
Pagáč oškvarkový|400|9|42|21.5|2|50|1 kus
Pagáč syrový|390|10|41|20.5|2|40|1 kus
Praclík|340|9|67|3.5|3|80|1 kus
#Zelenina a huby
Hrášok|80|5.4|14|0.4|5|100|porcia
Kukurica, konzerva|85|3|16|1.2|2.5|100|porcia
Paradajka|18|0.9|3.9|0.2|1.2|100|1 kus
Uhorka šalátová|15|0.7|3.6|0.1|0.5|100|porcia
Paprika červená|31|1|6|0.3|2.1|150|1 kus
Mrkva|41|0.9|9.6|0.2|2.8|80|1 kus
Brokolica|34|2.8|7|0.4|2.6|150|porcia
Karfiol|25|1.9|5|0.3|2|150|porcia
Cuketa|17|1.2|3.1|0.3|1|150|porcia
Špenát|23|2.9|3.6|0.4|2.2|100|porcia
Hlávkový šalát|15|1.4|2.9|0.2|1.3|50|porcia
Kapusta biela|25|1.3|5.8|0.1|2.5|150|porcia
Kyslá kapusta|19|0.9|4.3|0.1|2.9|150|porcia
Cibuľa|40|1.1|9.3|0.1|1.7|80|1 kus
Šampiňóny|22|3.1|3.3|0.3|1|100|porcia
Avokádo|160|2|8.5|14.7|6.7|100|pol kusa
Olivy|145|1|3.8|15|3.3|30|porcia
Kukurica, varený klas|96|3.4|19|1.5|2.4|150|1 klas
Paprika zelená / biela|22|0.9|4.2|0.2|1.7|100|1 kus
Cherry paradajky|20|0.9|3.6|0.2|1.2|100|hrsť
Paradajky krájané, konzerva|22|1.2|3.8|0.2|1.1|200|porcia
Paradajková passata|32|1.5|5.5|0.2|1.4|200|porcia
Paradajkový pretlak|90|4.3|16|0.5|4|20|1 lyžica
Sušené paradajky v oleji|210|4.5|14|14|6|30|porcia
Uhorky kyslé, sterilizované|25|0.7|4.8|0.1|1|50|1 kus
Kapusta červená|31|1.4|6|0.2|2.1|150|porcia
Kapusta čínska|16|1.2|2.2|0.2|1.2|100|porcia
Kel hlávkový|28|2|4.5|0.2|3|150|porcia
Kel kučeravý|40|3.5|4.5|1|4|80|porcia|kale
Ružičkový kel|43|3.4|7|0.3|3.8|150|porcia
Kaleráb|27|1.7|4.5|0.1|2.5|150|1 kus
Reďkovka|16|0.7|2.5|0.1|1.6|50|5 kusov
Cvikla, varená|44|1.7|8.5|0.2|2|100|porcia|cervena repa
Petržlen, koreň|55|2.3|9|0.6|4|80|1 kus
Zeler, koreň|42|1.5|7.5|0.3|1.8|100|porcia
Zeler stonkový|16|0.7|2|0.2|1.6|80|2 stonky
Pór|50|1.5|11|0.3|1.8|80|porcia
Cesnak|149|6.4|31|0.5|2.1|4|1 strúčik
Jarná cibuľka|32|1.8|6|0.2|2.6|20|porcia
Baklažán|25|1|4|0.2|3|200|porcia
Tekvica hokkaido|40|1.3|8|0.2|1.8|200|porcia
Tekvica maslová|45|1|10|0.1|2|200|porcia
Fazuľové struky|31|1.8|5|0.2|2.7|150|porcia|fazulka zelena
Špargľa|20|2.2|2.5|0.1|2.1|150|porcia
Rukola|25|2.6|2.1|0.7|1.6|30|hrsť
Ľadový šalát|14|0.9|2|0.1|1.2|100|porcia
Mix zeleniny, mrazený|55|2.7|9|0.5|3.2|200|porcia
Hliva ustricová|33|3.3|4.5|0.4|2.3|100|porcia
Huby lesné, čerstvé|27|3|3|0.4|3|100|porcia|dubaky hriby
Ďumbier|80|1.8|16|0.8|2|5|porcia
Pažítka, petržlenová vňať|36|3|4|0.7|3|5|porcia|bylinky
Kimchi|20|1.5|2.5|0.4|1.6|80|porcia
#Ovocie
Jablko|52|0.3|14|0.2|2.4|170|1 kus
Banán|89|1.1|23|0.3|2.6|120|1 kus
Pomaranč|47|0.9|12|0.1|2.4|150|1 kus
Mandarínka|53|0.8|13|0.3|1.8|75|1 kus
Hruška|57|0.4|15|0.1|3.1|170|1 kus
Hrozno|69|0.7|18|0.2|0.9|125|porcia
Jahody|32|0.7|7.7|0.3|2|150|porcia
Čučoriedky|57|0.7|14|0.3|2.4|100|porcia
Maliny|52|1.2|12|0.7|6.5|100|porcia
Kivi|61|1.1|15|0.5|3|75|1 kus
Datle sušené|280|2.5|75|0.4|8|8|1 kus
Hrozienka|300|3.1|68|0.5|3.7|30|porcia
Ananás|50|0.5|12|0.1|1.4|150|porcia
Broskyňa|39|0.9|9|0.3|1.5|150|1 kus
Nektárinka|44|1.1|9.5|0.3|1.7|140|1 kus
Marhuľa|48|1.4|10|0.4|2|40|1 kus
Slivka|46|0.7|10.5|0.3|1.4|40|1 kus
Čerešne|63|1.1|14.5|0.2|2.1|125|porcia
Višne|50|1|11|0.3|1.6|125|porcia
Melón červený|30|0.6|7|0.2|0.4|300|1 kúsok|dyna
Melón žltý|34|0.8|8|0.2|0.9|200|porcia
Mango|60|0.8|14|0.4|1.6|200|1 kus
Grapefruit|42|0.8|9.5|0.1|1.6|200|1 kus
Citrón|29|1.1|6.5|0.3|2.8|60|1 kus
Limetka|30|0.7|7.5|0.2|2.8|45|1 kus
Granátové jablko, zrnká|83|1.7|16|1.2|4|100|porcia
Ríbezle|56|1.4|10|0.2|4.3|100|porcia
Černice|43|1.4|6|0.5|5.3|100|porcia
Egreše|44|0.9|7|0.6|4.3|100|porcia
Brusnice sušené|325|0.2|78|1.2|5.5|25|hrsť
Figa čerstvá|74|0.8|17|0.3|2.9|50|1 kus
Figy sušené|250|3.3|54|0.9|9.8|20|1 kus
Marhule sušené|241|3.4|53|0.5|7.3|30|4 kusy
Slivky sušené|240|2.2|57|0.4|7.1|30|4 kusy
Hurmikaki|70|0.6|16|0.2|3.6|170|1 kus|kaki persimon
Papája|43|0.5|9.5|0.3|1.7|150|porcia
Kokos čerstvý|354|3.3|6.5|33.5|9|40|kúsok
Lesné ovocie, mrazené|45|1|8|0.4|4|150|porcia
Ananás z konzervy|60|0.4|14|0.1|0.8|100|porcia
Kompót broskyňový|65|0.5|15.5|0.1|1|150|porcia
Jablková výživa, pyré|50|0.3|11.5|0.1|1.5|100|1 kapsička
#Orechy a semienka
Vlašské orechy|654|15|14|65|6.7|30|hrsť
Mandle|580|21|9|50|12.5|30|hrsť
Kešu|555|18|30|44|3.3|30|hrsť
Arašidy pražené|590|25|20|49|8.5|30|hrsť
Arašidové maslo|600|25|18|50|7|20|1 lyžica
Chia semienka|486|17|42|31|34|10|1 lyžica
Ľanové semienka|534|18|29|42|27|10|1 lyžica
Lieskové orechy|628|15|8|61|9.7|30|hrsť
Pistácie|560|20|18|45|10|30|hrsť
Para orechy|659|14|4.5|67|7.5|15|3 kusy
Pekanové orechy|691|9|5|72|9.6|30|hrsť
Makadamové orechy|718|8|5|76|8.6|30|hrsť
Píniové oriešky|673|14|9.5|68|3.7|15|1 lyžica
Arašidy solené|605|26|13|49|8|30|hrsť
Slnečnicové semienka|584|21|12|51|8.6|20|2 lyžice
Tekvicové semienka|565|30|5|49|6|20|2 lyžice
Sezam|573|18|12|50|12|10|1 lyžica
Mak mletý|525|18|9|42|20|20|2 lyžice
Mandľové maslo|615|21|9|55|10|20|1 lyžica
Kešu maslo|595|18|27|48|3.5|20|1 lyžica
Tahini|600|17|13|54|9|15|1 lyžica
Kokos strúhaný|660|6.9|7.5|64.5|16|10|1 lyžica
Zmes orechov a hrozienok|480|13|35|31|6|30|hrsť|studentska
#Tuky, omáčky a dochucovadlá
Olivový olej|884|0|0|100|0|10|1 lyžica
Repkový olej|884|0|0|100|0|10|1 lyžica
Majonéza|700|1|2|77|0|15|1 lyžica
Tatárska omáčka|480|1|7|50|0.3|30|porcia
Kečup|105|1.2|24|0.2|0.8|15|1 lyžica
Horčica|85|5|7|4|3|10|1 lyžička
Hummus|250|7.5|13|18|6|50|porcia
Cukor|400|0|100|0|0|5|1 lyžička
Med|320|0.4|80|0|0|15|1 lyžica
Džem|250|0.4|61|0.1|1|20|1 lyžica
Slnečnicový olej|884|0|0|100|0|10|1 lyžica
Kokosový olej|890|0|0|99|0|10|1 lyžica
Bravčová masť|895|0|0|99.5|0|10|1 lyžica
Ghí, prepustené maslo|890|0.3|0|99|0|10|1 lyžica|ghee
Margarín|540|0.2|0.5|60|0|10|1 lyžička
Majonéza light|280|0.7|8|27|0.3|15|1 lyžica
Cesnaková omáčka|350|1.2|6|36|0.3|30|porcia
Jogurtový dresing|130|2.5|6|10.5|0.2|30|porcia
BBQ omáčka|165|0.8|39|0.3|0.8|30|porcia
Sladká čili omáčka|200|0.4|49|0.2|0.8|30|porcia
Sriracha|95|2|18|1|2|10|1 lyžička
Sójová omáčka|60|8.5|6|0.1|0.7|15|1 lyžica
Worčestrová omáčka|85|1|20|0.1|0|5|1 lyžička
Pesto bazalkové|450|5|6|45|2|25|porcia
Paradajková omáčka na cestoviny|60|1.5|8|2.2|1.7|150|porcia
Syrová omáčka|180|6|7|14|0.2|50|porcia
Bešamel|130|3.8|9.5|8.5|0.3|100|porcia
Hnedá omáčka k mäsu|65|1.5|5.5|4|0.3|80|porcia
Hubová omáčka|90|2.2|6|6.3|0.7|150|porcia
Kôprová omáčka|95|2.3|9|5.5|0.3|200|porcia
Paradajková omáčka sladká (k mäsu)|75|1.5|12.5|2|1|200|porcia|paradajkova omacka rajska
Guacamole|150|1.8|3|14|5.5|50|porcia
Tzatziki|95|4|4|7|0.4|80|porcia
Chren|65|2.5|11|0.6|5|15|1 lyžica
Ocot balzamikový|88|0.5|21|0|0|10|1 lyžica
Javorový sirup|265|0|66|0.1|0|15|1 lyžica
Agávový sirup|305|0.1|76|0|0|15|1 lyžica
Čakankový sirup|165|0|8|0|65|10|1 lyžička
Kakao nesladené|355|21|14|18|29|10|1 lyžica
Kokosové mlieko, konzerva|185|1.7|2.8|18.5|0.5|100|porcia
Droždie lahôdkové|345|50|17|5|20|10|1 lyžica
Želatína|345|86|0|0|0|10|1 balíček
Vývar z kocky|7|0.3|0.6|0.4|0|250|1 šálka|bujon
#Sladkosti a snacky
Nutella / lieskový krém|539|6.3|57.5|31|3|15|1 lyžička
Horká čokoláda 70 %|580|9|36|42|11|20|4 kocky
Mliečna čokoláda|535|7.5|58|30|2|20|4 kocky
Zemiakové lupienky|535|6|52|33|4.5|50|porcia
Zmrzlina|205|3.5|24|11|0.7|80|2 kopčeky
Biela čokoláda|545|6.5|58|32|0|20|4 kocky
Horalka|520|7|58|28.5|2.5|50|1 kus|sedita
Oblátka s čokoládou|530|6.5|60|29|2.5|30|1 kus|kakaove rezy mila
Tyčinka čokoládová s karamelom|480|7.5|60|23|1.5|50|1 kus|snickers mars twix
Müsli tyčinka|410|6.5|65|13|5|30|1 kus|cerealna
Maslové sušienky|480|7|68|20|2|25|3 kusy|keksy
Cookies s čokoládou|490|5.5|62|24|2.5|25|1 kus|susienky
Piškóty|385|9|79|3.5|1|20|5 kusov
Medovníky|370|6|74|5|1.5|30|2 kusy|pernik
Gumené cukríky|340|6|77|0.2|0|30|porcia|haribo
Tvrdé cukríky|390|0|97|0.1|0|5|1 kus
Sorbet ovocný|120|0.4|29|0.2|0.8|80|2 kopčeky
Nanuk v čokoláde|320|4|30|20.5|1|80|1 kus|magnum
Popcorn|480|9|52|25|10|30|porcia|pukance
Slané tyčinky|390|11|74|5|4|30|porcia
Krekry|480|9|62|21.5|3|30|porcia
Nachos, tortilla chipsy|490|7|61|23|5|50|porcia
Arašidové chrumky|500|13|52|26|3|50|porcia|kukuricne krupky
Proteínové chipsy|390|40|35|10|3|40|1 balenie
Halva|530|12|48|32|4|30|porcia
Želé, puding z prášku s mliekom|100|3|16|2.6|0.2|200|porcia|puding
Ryžový puding s mliekom|115|3.5|18.5|3|0.2|200|1 téglik
#Koláče a zákusky
Croissant|406|8.2|46|21|2.6|60|1 kus
Šiška|390|6|47|20|1.7|60|1 kus
Koláč tvarohový|290|9|37|12|1|100|1 kus
Štrúdľa jablková|235|3|35|9.5|2|120|1 kus|zavin
Štrúdľa maková|330|7|42|14.5|4|100|1 kus|zavin makovnik
Makovník / orechovník|390|8.5|49|17.5|4|60|1 plátok|zavin
Bublanina|250|5.5|38|8.5|1.3|100|1 kus
Mrežovník s lekvárom|390|5|57|16|1.8|70|1 kus
Koláč s ovocím a posýpkou|285|5|43|10.5|1.5|100|1 kus
Lekvárový koláč kysnutý|310|6.5|53|8|2|80|1 kus|buchta
Buchty na pare s lekvárom|255|6|50|3.5|2|100|1 kus|parene
Pečené buchty s tvarohom|290|8.5|43|9.5|1.5|70|1 kus
Cheesecake|320|6|26|21.5|0.5|120|1 kus
Tiramisu|290|5.5|28|17.5|0.6|120|porcia
Brownies|430|5.5|50|23.5|3|60|1 kus
Muffin čokoládový|400|6|49|20|2|80|1 kus
Medovník (torta)|390|5|52|18.5|1|100|1 kus|marlenka
Čokoládová torta|370|5|42|20.5|2|100|1 kus
Veterník|320|5|29|20.5|0.6|100|1 kus
Krémeš|260|4.5|30|13.5|0.6|120|1 kus
Punčový rez|350|4|58|11.5|1|70|1 kus
Perník na plechu|330|6|54|10.5|2|70|1 kus
Banánový chlieb|290|5|46|10|2|70|1 plátok|banana bread
Vianočné pečivo (linecké)|470|6|58|24|2|20|2 kusy|kolaciky
Trdelník|350|8|53|12|2|100|1 kus
Donut s polevou|420|5|50|22.5|1.5|60|1 kus
#Raňajky a nátierky
Omeleta|155|11|0.8|12|0|150|porcia
Praženica|175|11|1.2|14|0|150|porcia
Ovsená kaša s mliekom|105|4.2|14.5|3|1.8|300|porcia
Ovsená kaša s vodou|65|2.3|10.5|1.2|1.8|300|porcia
Ovsená kaša s proteínom a banánom|115|7.5|16|2.2|1.9|350|porcia
Krupicová kaša s kakaom a maslom|135|4|20|4.5|0.5|300|porcia
Ryžová kaša (mliečna ryža)|120|3.5|20.5|2.6|0.3|300|porcia
Overnight oats s jogurtom|130|6|17|3.8|2.5|300|porcia|nocne vlocky
Volské oko|195|13.5|0.8|15|0|60|1 kus|vajce
Hemendex|210|15|0.9|16.5|0|180|porcia|vajcia sunka
Vajíčková nátierka|230|10|2|20|0.1|60|porcia|vajce vajickova
Tuniaková nátierka|190|15|2|13.5|0.2|60|porcia
Cesnaková nátierka so syrom|290|11|3|26|0.2|50|porcia
Bryndzová nátierka|300|12|2|27|0.2|50|porcia
Tvarohová nátierka s pažítkou|115|11|3.5|6|0.1|60|porcia
Avokádová nátierka|165|2|3|15.5|6|60|porcia
Oškvarková nátierka|500|13|2|49|0.2|40|porcia
Treska v majonéze|240|7|7|20.5|0.5|140|1 balenie|rybaci salat
Parížsky šalát|290|5|6|27|0.5|100|porcia|salat lahodky
Chlebík so šunkou a syrom|235|13|25|9|2.5|100|1 kus
Obložený chlebíček|230|7.5|22|12.5|1.5|90|1 kus
Toast so šunkou a syrom|275|14.5|27|12|1.8|120|1 kus|hrianka zapekany
Chlieb vo vajíčku|265|9|25|14|1.7|100|1 krajec|vajce smazeny
Francúzsky toast|240|8.5|26|11|1.3|100|1 kus
Lievance|220|6.5|32|7.5|1|50|1 kus|pancakes
Proteínové lievance|185|16|19|4.8|2|150|porcia|pancakes
Vafle|310|7|38|14.5|1.3|75|1 kus
Smoothie ovocné|55|0.8|12|0.3|1.3|300|1 pohár
Proteínový nápoj s mliekom|70|9|5|1.6|0|330|1 šejker|shake
#Polievky
Slepačí vývar s rezancami|35|2.5|3.5|1.2|0.3|330|1 tanier|kuracia polievka
Kapustnica|65|3.5|4|4|1.2|330|1 tanier
Fazuľová polievka|80|4.5|9|3|2.5|330|1 tanier
Kurací vývar so zeleninou a mäsom|45|4.2|2.8|1.8|0.4|330|1 tanier|slepaci polievka
Hovädzí vývar s rezancami|45|3.5|4|1.6|0.3|330|1 tanier|polievka
Zeleninová polievka|40|1.2|5.5|1.5|1.3|330|1 tanier
Paradajková polievka|50|1.2|8|1.5|0.9|330|1 tanier
Zemiaková polievka|55|1.3|8|2|0.9|330|1 tanier
Šošovicová polievka|75|4.3|9.5|2|2.8|330|1 tanier
Hrachová polievka|80|4.5|10|2.2|3|330|1 tanier
Cesnaková polievka so syrom a krutónmi|75|3|6.5|4.1|0.4|330|1 tanier
Cibuľová polievka|55|2|5.5|2.7|0.7|330|1 tanier
Brokolicová krémová polievka|60|2.1|4.5|3.7|1.2|330|1 tanier
Tekvicová krémová polievka|55|1|6.5|2.8|1|330|1 tanier
Hubová krémová polievka|65|1.7|5|4.2|0.6|330|1 tanier
Gulášová polievka|75|5.5|5.5|3.4|0.9|330|1 tanier
Držková polievka|70|6|4|3.3|0.4|330|1 tanier
Kelová polievka|50|1.6|5.5|2.2|1.4|330|1 tanier
Kyslá polievka (mliečna)|60|2|6.5|2.8|0.6|330|1 tanier
Kulajda|85|2.8|7|5|0.7|330|1 tanier|kopor hubova polievka
Boršč|50|2.7|5|2|1.2|330|1 tanier|polievka
Rybacia polievka|60|5|3.5|2.8|0.4|330|1 tanier|halaszle
Pho s hovädzím|50|4|6|1|0.3|500|1 misa|polievka vietnamska
Ramen|80|4.5|9|2.8|0.6|500|1 misa|polievka
Instantná rezancová polievka, pripravená|75|1.6|9.5|3.3|0.5|350|porcia
#Hlavné jedlá
Bryndzové halušky so slaninou|215|8|24|10|1.5|400|porcia
Guláš hovädzí|115|10|5|6|1|300|porcia
Segedínsky guláš|115|7.5|4|8|1|300|porcia
Sviečková omáčka s mäsom|130|9|7|7.5|1|300|porcia
Šošovicový prívarok|105|6.5|15|2|4.5|300|porcia
Rizoto s kuracím mäsom|140|8.5|18|3.5|1|350|porcia
Špagety bolognese|140|7|17|4.7|1.5|400|porcia
Kurací perkelt|115|12|4|5.5|0.6|300|porcia|paprikas
Kurací paprikáš so smotanou|125|11.5|4.5|6.7|0.5|300|porcia
Kura na paprike|125|11.5|4.5|6.7|0.5|300|porcia
Kuracie na smotane s hubami|130|13|4|7|0.4|300|porcia|hribova omacka
Kuracie soté so zeleninou|110|13|4.5|4.5|1.2|300|porcia
Kuracie kari s kokosovým mliekom|135|11|5|8|1|300|porcia|curry
Čína s kuracím mäsom|110|10|7.5|4.5|1|300|porcia|kung pao
Kuracie tikka masala|130|11|6|7|1|300|porcia|indicke maslove kura
Grilované kuracie prsia so zeleninou|110|16|3.5|3.5|1.2|350|porcia
Kurací prírodný rezeň|165|25|3|6|0.1|150|1 rezeň|prirodny
Kuracie nugety|270|15|17|16|1|120|6 kusov
Kurací Cordon bleu, vyprážaný|265|18|12|16|0.6|200|1 kus
Vyprážaný bravčový rezeň|290|19|14|17.5|0.7|150|1 rezeň|snicel
Čiernohorský rezeň|260|12|16|16.5|1.3|200|1 rezeň|zemiakove cesto kuracie
Vyprážaný syr|360|18|17|24.5|0.8|130|1 kus|smazeny
Vyprážaná ryba|230|15.5|14|12.5|0.7|150|porcia
Vyprážaný karfiol|200|5|16|13|1.8|200|porcia
Vyprážané šampiňóny|215|5.5|17|14|1.5|200|porcia
Fašírka|250|15|10|16.5|0.7|100|1 kus|karbonatok fasirky
Mäsové guľky v paradajkovej omáčke|140|9|8|7.8|0.8|300|porcia
Sekaná pečená|235|15|8|16|0.5|150|1 plátok|fasirka
Plnená paprika v omáčke|95|5|9|4.2|1.2|400|porcia
Holubky, plnená kapusta|120|7|7|7|1.3|350|porcia|kapustne listy
Bravčový perkelt|150|12|4|9.5|0.6|300|porcia
Bravčový guláš|140|11|5|8.5|0.8|300|porcia
Bravčové na rasci, pečené|210|23|1.5|12.5|0.1|150|porcia
Vepřo knedlo zelo|165|9|17|6.6|1.6|500|porcia|bravcove knedla kapusta
Živánska pečienka|165|9|10|9.8|1.2|350|porcia
Pečené koleno|270|22|0.5|20|0|300|porcia
Pečená kačka s lokšou a kapustou|230|11|17|13|1.6|450|porcia|kacica
Hovädzia roštenka na cibuli|155|18|4|7.5|0.5|200|porcia
Sviečková s knedľou|160|9|18|5.8|1.2|500|porcia
Hovädzí Stroganov|150|12|5|9|0.5|300|porcia|stroganoff
Hovädzí tatársky biftek|190|19|2|11.8|0.3|150|porcia|tatarak
Čili con carne|110|8.5|8|4.6|2.8|350|porcia|chilli
Lečo s vajcom|85|4.5|4|5.6|1.1|300|porcia|leco
Lečo s klobásou|115|5.5|4|8.5|1.1|300|porcia|leco
Francúzske zemiaky|165|7|14|9|1.4|350|porcia|zapekane
Zapekané cestoviny so šunkou a syrom|195|10.5|20|8|1|350|porcia
Zapekané cestoviny s kuracím a brokolicou|165|11.5|17|5.5|1.4|350|porcia
Cestoviny carbonara|230|10.5|24|10|1.1|350|porcia|spagety
Cestoviny aglio e olio|215|5.5|28|9|1.5|300|porcia|spagety cesnak olej
Cestoviny s pestom|220|6.5|28|9|1.7|300|porcia
Cestoviny so syrovou omáčkou|195|7.5|22|8.5|1|350|porcia
Cestoviny s paradajkovou omáčkou|130|4.3|22.5|2.5|1.8|350|porcia
Cestoviny s kuracím mäsom a smotanou|175|11|19|6|1|350|porcia
Cestoviny s tuniakom|150|10|20|3.2|1.4|350|porcia
Lasagne bolognese|155|8.5|13|7.6|1|350|porcia
Rizoto hubové|135|3.5|20|4.5|0.8|350|porcia
Rizoto zeleninové|120|3|20|3|1.3|350|porcia
Paella s morskými plodmi|140|8|19|3.4|0.9|350|porcia
Vyprážaná ryža s vajcom a zeleninou|165|5|24|5.3|1.1|300|porcia|smazena
Smažené rezance s kuracím|150|9|18|4.5|1.2|350|porcia|vyprazane
Pad Thai|165|8|21|5.5|1.2|350|porcia
Bryndzové pirohy|205|7|29|6.8|1.6|350|porcia
Pirohy so zemiakovou plnkou|175|5|31|3.5|1.8|350|porcia
Strapačky s kapustou|160|4.5|24|5|2|400|porcia|halusky
Strapačky s kapustou a slaninou|195|6|23|8.5|2|400|porcia|halusky
Halušky s tvarohom|170|8|25|4|1.6|400|porcia
Zemiakové placky|240|4.5|29|11.8|2.2|80|1 kus|harula bramboraky
Zemiakový prívarok kyslý|80|1.8|12|2.8|1.2|300|porcia
Fazuľový prívarok|105|5.5|13|3|4|300|porcia
Hrachová kaša|130|7.5|17|3.2|5.5|250|porcia
Špenátový prívarok|75|3|5.5|4.5|1.6|200|porcia
Tekvicový prívarok|65|1.5|7|3.5|0.9|300|porcia
Dusená kapusta|75|1.3|9|3.5|2|200|porcia
Losos pečený so zeleninou|140|14|3|8|1|300|porcia
Treska zapekaná so zeleninou|95|13|3.5|3|0.9|300|porcia
Falafel|330|13|26|18|8|100|5 kusov
Cícerové kari|130|5|13.5|6|4|300|porcia|curry vegetarianske
Šošovicový dal|115|6.5|15|3|3.5|300|porcia
Zeleninové kari s tofu|105|5.5|6|6.5|1.7|300|porcia|curry
Zapekaná zelenina so syrom|95|5|5.5|5.8|1.7|300|porcia
Ratatouille|55|1.2|5.5|2.9|1.8|300|porcia|zelenina dusena
Musaka|140|7|8|8.8|1.4|350|porcia|baklazan
Quiche so zeleninou|250|8|18|16|1.3|150|1 kus|slany kolac
#Sladké jedlá
Palacinky s džemom|230|5.5|35|7.5|1.2|80|1 kus
Palacinky s nutellou|300|6.5|37|14|1.5|90|1 kus
Palacinky s tvarohom|215|9|26|8.2|0.8|110|1 kus
Palacinka samotná|210|7|27|8|0.9|60|1 kus
Šúľance s makom|240|5.5|40|6.5|3|300|porcia|slance
Šúľance so strúhankou|230|5|40|5.3|2|300|porcia
Rezance s makom|270|8|41|8|3.5|300|porcia|cestoviny
Rezance s tvarohom a cukrom|210|9|31|5.3|1.2|300|porcia|cestoviny
Rezance s orechmi|285|8|38|11|2|300|porcia|cestoviny
Parené buchty s makom a maslom|290|7|43|10|2.5|250|porcia
Ovocné knedle s tvarohom|210|8|32|5.5|1.5|300|porcia|slivkove gule
Slivkové gule zemiakové|180|3.5|34|3.2|1.8|300|porcia|knedle
Žemľovka s tvarohom a jablkami|185|7|28|5|1.3|300|porcia
Ryžový nákyp s ovocím|150|4.5|24|4|0.6|300|porcia
Dukátové buchtičky s krémom|210|5.5|35|5.2|1|300|porcia
Trhanec|235|7.5|33|8|1|250|porcia
#Šaláty
Caesar šalát s kuraťom|140|10|5|9|1|300|porcia
Šopský šalát|75|3.3|3.5|5.3|1.1|300|porcia|feta
Grécky šalát|100|3.3|3.5|8|1.2|300|porcia|feta
Caprese šalát|165|9.5|2.5|13|0.7|250|porcia|mozzarella paradajky
Tuniakový šalát so zeleninou|95|9|3.5|5|1.3|350|porcia
Miešaný zeleninový šalát s olejom|60|1|3.5|4.6|1.3|200|porcia
Uhorkový šalát sladkokyslý|30|0.6|6|0.2|0.5|200|porcia
Uhorkový šalát so smotanou|45|1.2|4|2.6|0.5|200|porcia
Kapustový šalát|45|1|6.5|1.5|2|150|porcia
Coleslaw|150|1.2|8.5|12.2|1.8|150|porcia|kapustovy salat
Zemiakový šalát s majonézou|170|3|14|11|1.6|250|porcia
Zemiakový šalát s olejom a cibuľou|115|1.8|15.5|4.8|1.6|250|porcia
Cestovinový šalát so zeleninou|165|5|20|7|1.5|300|porcia
Kuskusový šalát|145|4|20|5|2|300|porcia
Šošovicový šalát s fetou|145|7.5|13|6|4.5|300|porcia
Cviklový šalát|60|1.3|12|0.2|1.9|100|porcia
Mrkvový šalát s jablkom|50|0.6|11|0.2|2.2|150|porcia
#Rýchle občerstvenie
Pizza margherita|255|11|32|9|2|350|1 pizza
Hamburger so syrom|255|13|24|12|1.5|200|1 kus
Kebab v placke|215|11|20|10|1.8|400|1 kus
Pizza šunková|245|12|30|8.3|1.9|400|1 pizza|prosciutto
Pizza salámová|270|12|30|11|1.9|400|1 pizza|pepperoni
Pizza štyri druhy syra|285|13|29|12.8|1.7|400|1 pizza|quattro formaggi
Mrazená pizza|245|10.5|29|9|2|350|1 pizza
Hamburger|250|13|28|9.3|1.6|110|1 kus
Dvojitý burger so syrom|265|15|20|13.7|1.3|250|1 kus
Kurací burger|250|12|26|10.5|1.6|200|1 kus
Hot dog|260|9.5|25|13.3|1.4|150|1 kus|parok v rozku
Párok v lístkovom ceste|345|9|24|23.5|1.2|80|1 kus
Gyros s hranolkami|205|11|15|11|1.8|450|porcia
Kebab na tanieri bez prílohy|165|14|5|10|1.3|300|porcia|doner
Tortilla s kuracím mäsom|200|11.5|21|7.5|1.8|300|1 kus|wrap twister
Burrito|190|9|22|7|2.8|350|1 kus
Quesadilla|280|14|24|14|1.8|200|porcia
Tacos s mäsom|215|10|19|10.8|2.5|100|1 kus
Langoš so syrom a cesnakom|310|9|34|15|1.5|250|1 kus
Sushi maki, nigiri|145|6|26|1.8|0.8|240|8 kusov
Poke bowl s lososom|145|8|16.5|5|1.5|450|1 misa
Jarné závitky vyprážané|230|6|24|12|1.8|80|1 kus
Letné závitky čerstvé|115|5.5|19|1.7|1.2|100|1 kus
Bageta so šunkou a syrom|240|11|27|9.5|1.7|220|1 kus|sendvic
Bageta s kuracím mäsom|225|11.5|26|8|1.7|220|1 kus|sendvic
Cibuľové krúžky|330|4.5|36|18.5|2.3|100|porcia
Kuracie stripsy|250|18|15|13|0.9|120|3 kusy
Kuracie krídelká vyprážané|300|20|8|21|0.5|150|5 kusov|kfc
Pirôžky s mäsom|290|9|30|15|1.5|80|1 kus
#Nápoje
Káva čierna|2|0.1|0|0|0|200|1 šálka
Cappuccino|40|2.2|3.3|2|0|180|1 šálka
Coca-Cola|42|0|10.6|0|0|330|1 plechovka|pepsi
Pomarančový džús|45|0.7|10|0.2|0.2|250|1 pohár
Kofola|32|0|8|0|0|500|veľká
Pivo 10°|36|0.3|2.8|0|0|500|veľké
Pivo 12°|43|0.5|3.8|0|0|500|veľké
Nealko pivo|26|0.3|5.5|0|0|500|veľké
Víno suché|80|0.1|2|0|0|200|2 deci
Pálenka 40 %|225|0|0|0|0|40|1 štamperlík
Voda, minerálka|0|0|0|0|0|250|1 pohár
Čaj nesladený|1|0|0.2|0|0|250|1 šálka
Čaj s cukrom|16|0|4|0|0|250|1 šálka
Káva s mliekom|15|0.8|1.2|0.7|0|200|1 šálka
Latte|45|2.6|3.9|2.1|0|300|1 pohár
Espresso|3|0.1|0.4|0.1|0|40|1 šálka
Viedenská káva|85|0.6|1.5|8.5|0|180|1 šálka
Instantná káva 3v1|75|0.8|13|2.2|0|150|1 šálka
Horúca čokoláda|95|3.5|13.5|2.8|1|200|1 šálka
Kakao s mliekom a cukrom|75|3.4|10|2|0.5|250|1 šálka
Cola bez cukru (zero, light)|0.5|0|0|0|0|330|1 plechovka|coca pepsi
Limonáda, malinovka|35|0|8.5|0|0|330|1 pohár|sprite fanta vinea
Domáca limonáda|28|0.1|7|0|0|400|1 pohár
Ľadový čaj|20|0|4.8|0|0|330|1 pohár
Energetický nápoj|45|0|11|0|0|250|1 plechovka|red bull
Energetický nápoj bez cukru|3|0|0.2|0|0|250|1 plechovka|red bull
Iontový nápoj|25|0|6|0|0|500|1 fľaša|izotonicky
Ochutená minerálka|18|0|4.3|0|0|500|1 fľaša
Sirup s vodou|30|0|7.5|0|0|250|1 pohár
Jablkový džús|46|0.1|11|0.1|0.1|250|1 pohár
Paradajkový džús|18|0.8|3.3|0.1|0.5|250|1 pohár
Zeleninový / mrkvový džús|38|0.8|8|0.1|0.7|250|1 pohár
Radler|38|0.2|7|0|0|500|veľký
Pivo čierne|46|0.5|4.8|0|0|500|veľké|tmave
Víno polosladké|90|0.1|5.5|0|0|200|2 deci
Sekt, prosecco|72|0.2|1.5|0|0|100|1 pohár|sumive vino
Varené víno|95|0.1|10|0|0|200|2 deci
Likér|300|0|32|0|0|40|1 štamperlík
Aperol spritz|75|0|8|0|0|250|1 pohár
Cider|48|0|5|0|0|330|1 fľaša
#Výživové doplnky
Srvátkový proteín|390|78|7|6|0|30|1 odmerka
Proteínová tyčinka|360|33|32|12|8|55|1 tyčinka
Proteín, izolát|370|86|2|1|0|30|1 odmerka|protein
Proteín vegánsky|385|74|7|6.5|4|30|1 odmerka|protein hrachovy
Gainer|380|20|71|2|2|100|porcia
Kreatín|0|0|0|0|0|5|1 odmerka
BCAA / EAA prášok|360|85|4|0|0|10|1 odmerka
Kolagén prášok|360|90|0|0|0|10|1 odmerka
Energetický gél|260|0|65|0|0|40|1 kus
`.trim().split('\n').reduce((r,l)=>{if(l[0]==='#')KATEGORIE.push(l.slice(1));else{const a=l.split('|');r.push({id:'v'+r.length,n:a[0],u:a.slice(1,6).map(Number),g:+a[6],gl:a[7],k:KATEGORIE.length-1,s:a[8]||''})}return r},[]);
