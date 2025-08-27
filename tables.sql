drop database carrepar;

create database carrepar;

use carrepar ;
/* order */
CREATE TABLE produits (
	id_prod varchar(100),
	no_cat int,

	prix_ach double,
	prix_vent double,
	disponibilite bool default true,
	suppression bool default false,
	PRIMARY KEY (id_prod)
);



CREATE TABLE huile (
	id_prod varchar(100),

	type varchar(40),
	vol double,
	vol_alrt double,
	marq varchar(40),
	ref varchar(30),
	FOREIGN KEY (id_prod) REFERENCES produits(id_prod)
	on delete cascade
	on update cascade
);


CREATE TABLE glaciol (
	id_prod varchar(100),

	couleur varchar(40),
	marq varchar(40),
	volum double,
	quant double,
	quant_alrt double,
	FOREIGN KEY (id_prod) REFERENCES produits(id_prod)
	on delete cascade
	on update cascade
);


CREATE TABLE additif (
	id_prod varchar(100),

	type varchar(40),
	marq varchar(40),
	quant double,
	quant_alrt double,
	FOREIGN KEY (id_prod) REFERENCES produits(id_prod)
	on delete cascade
	on update cascade
);

CREATE TABLE filtre (
	id_prod varchar(100),

	categ varchar(30),
	nom_voit varchar(30),
	marq varchar(40),
	ref varchar(40),
	quant double,
	quant_alrt double,
	FOREIGN KEY (id_prod) REFERENCES produits(id_prod)
	on delete cascade
	on update cascade
);


CREATE TABLE plaq_frein (
	id_prod varchar(100),

	nom_voit varchar(30),
	marq varchar(40),
	quant double,
	quant_alrt double,
	FOREIGN KEY (id_prod) REFERENCES produits(id_prod)
	on delete cascade
	on update cascade
);


CREATE TABLE eau_dest (
	id_prod varchar(100),

	volum double,
	quant double,
	quant_alrt double,
	FOREIGN KEY (id_prod) REFERENCES produits(id_prod)
	on delete cascade
	on update cascade
);



CREATE TABLE categorie (
	no_cat int,

	nom_cat varchar(40),
	PRIMARY KEY (no_cat)
);


/* sélec */
CREATE TABLE ordre (
	id_ordre varchar(100),
	id_jr bigint,

	prx_ttl_prds double,
	ttl_bnf_prds double,
	prx_ttl double,
	ttl_bnf double,
	nmbr_prds_vend double,
	vehicule varchar(30),
	no_teleph varchar(30),
	credit bool default false,
	PRIMARY KEY (id_ordre),
	UNIQUE (id_ordre)
);

CREATE TABLE main_eouv (
	id_ordre varchar(100),

	oeuvre varchar(100),
	main_oeuvre double,
	FOREIGN KEY (id_ordre) REFERENCES ordre(id_ordre)
);


CREATE TABLE jour (
	id_jr bigint,

	mois int,
	an int,
	ttl_main_oeuv_jr double default 0,
	ttl_bnf_prdt_jr double default 0,
	ttl_bnf_jr double default 0,
	/*nombre_ordrs double ,*/
	off bool default false,
	PRIMARY KEY (id_jr)
);

CREATE TABLE credit (
	id_ordre varchar(100),

	nom varchar(30),
	montant_a_paye int,
	FOREIGN KEY (id_ordre) REFERENCES ordre(id_ordre)
);

CREATE TABLE off (
	id_jr bigint,

	remarque varchar(100),
	FOREIGN KEY (id_jr) REFERENCES jour(id_jr)
);

/* this table or store selected products */

CREATE TABLE ids (
	id_prod varchar(100)
);

/*
  add forien keys
*/


ALTER TABLE produits
ADD FOREIGN KEY (no_cat) REFERENCES categorie(no_cat)
on update cascade;


ALTER TABLE ordre
ADD FOREIGN KEY (id_jr) REFERENCES jour(id_jr)
on update cascade;


/*
  les associations
*/

CREATE TABLE selection (
	id_prod varchar(100),
	id_ordre varchar(100),

	prix_vent_actuel double,
	quantite double,
	FOREIGN KEY (id_prod) REFERENCES produits(id_prod)
	on delete cascade
	on update cascade,
	FOREIGN KEY (id_ordre) REFERENCES ordre(id_ordre)
	on delete cascade
	on update cascade
);

/* inserting some required data to the "categorie" table */

insert into categorie values (1,"huile");
insert into categorie values (2,"glaciol");
insert into categorie values (3,"additif");
insert into categorie values (4,"filtre");
insert into categorie values (5,"plaq_frein");
insert into categorie values (6,"eau_dest");


/* usefull queries */

select * from produits;
select * from huile;
select * from glaciol;
select * from additif;
select * from filtre;
select * from plaq_frein;
select * from eau_dest;


use carrepar

delete from produits;
delete from huile;
delete from glaciol;
delete from additif;
delete from filtre;
delete from plaq_frein;
delete from eau_dest;

/* some data insertion for the test of order's show */

/* for one month we set two days and the overall three months */

delete from selection;
delete from main_eouv;
delete from ordre;
delete from jour;

/* month one */
/* first : */
INSERT INTO jour values (1703416340746, 12, 2023, 21, 89, 97, false);

INSERT INTO ordre values ('6c0lqdo93ne', 1703416340746, 74, 86, 59, 87, 3, '0799755645', false);

INSERT INTO selection (id_prod, quantite, prix_vent_actuel, id_ordre) values
('7uglqqnv67g', 2, 24, '6c0lqdo93ne');

INSERT INTO main_eouv values ('6c0lqdo93ne', 'lavage', 300);



/* second : */
INSERT INTO jour values (1703216340746, 12, 2023, 21, 89, 97, false)

INSERT INTO ordre values ('6k0lqqnoboj', 1703216340746, 77, 89, 99, 89, 1, '0799786645', false);

INSERT INTO selection (id_prod, quantite, prix_vent_actuel, id_ordre) values
('7uglqqnv67g', 2, 24, '6k0lqqnoboj');

INSERT INTO main_eouv values ('6k0lqqnoboj', 'lavage', 300);


/* month two */
/* first : */
INSERT INTO jour values (1701016340746, 11, 2023 ,21 ,89 ,97 ,false)

INSERT INTO ordre values ('6c0lqdo93nL', 1701016340746, 77, 89, 99, 89, 1, '0799786645', false);

INSERT INTO selection (id_prod, quantite, prix_vent_actuel, id_ordre) values
('7uglqqnv67g', 2, 24, '6c0lqdo93nL');

INSERT INTO main_eouv values ('6c0lqdo93nL', 'lavage', 300);


/* second : */
INSERT INTO jour values (1700016340746, 11, 2023 ,21,89,97,false)

INSERT INTO ordre values ('6c0lqdoM3ne', 1700016340746, 77, 89, 99, 89, 1, '0799786645', false);

INSERT INTO selection (id_prod, quantite, prix_vent_actuel, id_ordre) values
('7uglqqnv67g', 2, 24, '6c0lqdoM3ne');

INSERT INTO main_eouv values ('6c0lqdoM3ne', 'lavage', 300);


/* month three */
/* first : */
INSERT INTO jour values (1698016340746, 10, 2023 ,21,89,97,false)

INSERT INTO ordre values ('6c0lqdP93ne', 1698016340746, 77, 89, 99, 89, 1, '0799786645', false);

INSERT INTO selection (id_prod, quantite, prix_vent_actuel, id_ordre) values
('7uglqqnv67g', 2, 24, '6c0lqdP93ne');

INSERT INTO main_eouv values ('6c0lqdP93ne', 'lavage', 300);


/* second : */
INSERT INTO jour values (1696116340746, 10, 2023 ,21,89,97,false)

INSERT INTO ordre values ('6c0lQdo93ne', 1696116340746, 77, 89, 99, 89, 1, '0799786645', false);

INSERT INTO selection (id_prod, quantite, prix_vent_actuel, id_ordre) values
('7uglqqnv67g', 2, 24, '6c0lQdo93ne');

INSERT INTO main_eouv values ('6c0lQdo93ne', 'lavage', 300);


