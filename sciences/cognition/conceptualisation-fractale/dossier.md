# La structure fractale de la conceptualisation

## Abstraction récursive, réification, autosimilarité, émergence et espaces des possibles

*Dossier de réflexion — 30 novembre 2026*

Ce document rassemble les deux réponses de la discussion sur l'hypothèse d'une structure fractale de la conceptualisation, en conservant leurs arguments, exemples, schémas, références et prolongements philosophiques. Les références sont réunies sous forme de liens bibliographiques utilisables hors de ChatGPT. Les schémas sont transcrits en texte pour rendre le fichier autonome ; les couvertures de livres sont remplacées par leurs notices bibliographiques. Quelques précisions signalées permettent de distinguer les résultats établis des analogies et des hypothèses.

## Sommaire

- Partie I — L'intuition initiale : une structure récursive de l'abstraction
- Partie II — Approfondissement scientifique et philosophique
  - 1. La réification (Anna Sfard)
  - 2. L'abstraction réfléchissante (Jean Piaget)
  - 3. La catégorification (John Baez et James Dolan)
  - 4. L'analogie (Douglas Hofstadter, Emmanuel Sander et Dedre Gentner)
  - 5. Les distinctions fractales (Andrew Abbott)
  - 6. Le groupe de renormalisation (Kenneth Wilson)
  - 7. Les études empiriques sur les réseaux de concepts
  - 8. Tentative de formalisation de l'hypothèse
  - 9. Lectures prioritaires
  - 10. Portée philosophique : la compression générative
- Bibliographie récapitulative

---

# Partie I — L'intuition initiale

## Point de départ : la réflexion proposée

> Je pense que la conceptualisation suit une espèce de loi fractale ; je m'explique : par exemple, en mathématiques, on s'occupe de nombres, puis on généralise, puis on fait émerger le concept d'ensemble, puis le concept d'espace vectoriel, puis de catégorie, etc. Les mêmes concepts reviennent, mais à des niveaux différents… Pas qu'en mathématiques d'ailleurs.

*Citation de la question initiale, orthographe et ponctuation légèrement corrigées.*

Cette intuition paraît féconde. Il ne s'agit pas simplement d'une accumulation de connaissances, mais d'une **structure récursive de l'abstraction** : les concepts construits à un niveau deviennent les objets élémentaires du niveau supérieur, où réapparaissent des mécanismes similaires.

Le terme « fractal » est intéressant parce qu'il suggère une forme d'autosimilarité à différentes échelles de conceptualisation.

## 1. En mathématiques

```text
┌───────────────────────────────────────────────┐
│                    Nombres                    │
│              Objets et opérations             │
└───────────────────────┬───────────────────────┘
                        ↓
    ┌───────────────────────────────────────┐
    │               Ensembles               │
    │        Collections et applications    │
    └───────────────────┬───────────────────┘
                        ↓
        ┌───────────────────────────────┐
        │       Espaces vectoriels      │
        │ Structures et applications    │
        │           linéaires           │
        └───────────────┬───────────────┘
                        ↓
            ┌───────────────────────┐
            │      Catégories       │
            │  Objets et morphismes │
            └───────────┬───────────┘
                        ↓
              ┌───────────────────┐
              │     Catégories    │
              │     supérieures   │
              │ Morphismes entre  │
              │    morphismes     │
              └───────────────────┘
```

*Une hiérarchie illustrative de niveaux d'abstraction, et non une chronologie stricte des mathématiques.* Les nombres ne précèdent pas logiquement tous les ensembles, et ces notions ne forment pas nécessairement une chaîne unique de généralisation.

Ce qui est remarquable, c'est qu'à chaque niveau, on retrouve des questions similaires :

- Quels sont les objets ?
- Quelles relations existent entre eux ?
- Comment les transformer ?
- Comment composer leurs transformations ?
- Quelles propriétés restent invariantes ?

On change de niveau d'abstraction, mais certains schémas de pensée persistent.

## 2. Les relations deviennent elles-mêmes des objets

La théorie des catégories est probablement l'illustration mathématique la plus nette de cette intuition.

### Niveau 1 — Des objets reliés par une fonction

```text
             f
       A ──────────→ B
```

### Niveau 2 — Des catégories reliées par un foncteur

```text
    Catégorie C                       Catégorie D
  ┌─────────────────┐              ┌─────────────────┐
  │  A ──────→ B    │      F       │ F(A) ───→ F(B)  │
  │   ╲       ╱     │ ───────────→ │   ╲       ╱     │
  │    ↘     ↙      │              │    ↘     ↙      │
  │       C₀        │              │       F(C₀)     │
  └─────────────────┘              └─────────────────┘
```

### Niveau 3 — Des foncteurs reliés par une transformation naturelle

```text
                  F
          ╭───────────────→╮
          │       α        │
      C   │       ⇓        │   D
          │                │
          ╰───────────────→╯
                  G

              α : F ⇒ G
```

Le passage à des structures de niveau supérieur est notamment étudié sous le nom de **catégorification**. John Baez et James Dolan lui ont consacré un article en 1998, *Categorification*, dans lequel ils examinent de tels passages entre niveaux de structures. Voir [référence 3](#bibliographie).

## 3. Ce phénomène dépasse les mathématiques

| Domaine | Niveaux successifs |
|---|---|
| Biologie | Molécule → cellule → organisme → écosystème |
| Informatique | Instruction → fonction → programme → système |
| Linguistique | Mot → phrase → discours |
| Logique | Proposition → raisonnement → métalogique |
| Sociologie | Individu → groupe → institution → société |
| Psychologie | Pensée → pensée sur sa pensée → métacognition |

Il faut cependant distinguer la composition matérielle (les cellules forment des organismes) de l'abstraction conceptuelle (on construit des concepts à partir d'autres concepts). Les deux présentent des ressemblances, mais ne sont pas nécessairement régies par la même loi.

## 4. Piaget avait une intuition très proche

Jean Piaget a développé le concept d'**abstraction réfléchissante** : l'esprit construit des connaissances nouvelles en prenant pour objet ses propres opérations intellectuelles antérieures, puis en les réorganisant à un niveau supérieur.

Autrement dit, l'intelligence ne se contente pas de penser les objets. Elle peut penser ses propres manières de penser les objets, puis recommencer.

Voir [référence 2](#bibliographie), développée dans la partie II.

## 5. Vers une théorie fractale de la connaissance ?

Cela rejoint la réflexion sur les espaces des possibles et l'émergence des structures.

```text
Niveau 1              Niveau 2               Niveau 3              Niveau 4

    ●                     △                     △                    △
   / \                   / \                   / \                  / \
  ●───●       →         △───△       →         △───△       →        △───△    → …

Objets et             Structures            Structures de        Structures de
relations             réifiées              structures           niveau supérieur
```

*Chaque structure devient une unité de construction au niveau supérieur. Les triangles représentent symboliquement des structures antérieures réutilisées comme objets, à la manière d'un motif imbriqué.*

**Hypothèse :** la connaissance se développe par itérations successives d'un mécanisme d'abstraction qui transforme les structures d'un niveau en objets du niveau suivant, tout en conservant certains motifs relationnels.

Le caractère fractal reste ici une analogie : il faudrait définir mathématiquement les niveaux, les transformations et les propriétés conservées pour en faire une véritable théorie.

Mais cette intuition soulève une question philosophique particulièrement profonde :

**Cette autosimilarité est-elle une propriété de notre intelligence, une propriété intrinsèque de la réalité, ou est-ce précisément parce que notre intelligence a émergé de cette réalité qu'elle en reproduit les structures ?**

---

# Partie II — Approfondissement scientifique et philosophique

On peut distinguer trois composantes dans cette intuition :

- **La récursivité** : le résultat d'une abstraction devient la matière première d'une nouvelle abstraction.
- **L'autosimilarité** : les mêmes motifs structurels réapparaissent à différents niveaux.
- **L'émergence** : chaque niveau possède des propriétés nouvelles qui n'étaient pas directement visibles au niveau précédent.

La combinaison de ces trois phénomènes est particulièrement intéressante. Plusieurs chercheurs ont étudié séparément ces mécanismes.

## 1. La réification : le moteur de l'abstraction

Prenons un exemple mathématique.

Initialement, une fonction est comprise comme une opération qui transforme un nombre en un autre nombre :

$$
f:x\mapsto x^2
$$

Mais à un niveau supérieur, la fonction cesse d'être uniquement une opération : elle devient elle-même un objet mathématique, sur lequel on peut effectuer des opérations.

La dérivation, par exemple :

$$
D:f\mapsto f'
$$

Puis cet opérateur devient à son tour un objet que l'on peut étudier, composer et transformer.

```text
┌────────────────────────────────────┐
│              Nombres               │
│             x → x²                 │
│     Transformation de nombres      │
└──────────────────┬─────────────────┘
                   ↓
┌────────────────────────────────────┐
│              Fonctions             │
│             f → f′                 │
│     Transformation de fonctions    │
└──────────────────┬─────────────────┘
                   ↓
┌────────────────────────────────────┐
│              Opérateurs            │
│             T → T*                 │
│    Transformation d'opérateurs     │
└────────────────────────────────────┘
```

*Les transformations d'un niveau deviennent les objets du niveau suivant. T* désigne ici l'opérateur adjoint, dans un cadre approprié, par exemple celui des opérateurs bornés sur un espace de Hilbert.*

Ce mécanisme porte un nom : **la réification**.

La chercheuse en didactique des mathématiques Anna Sfard a étudié précisément le passage d'une conception opérationnelle à une conception structurelle. Elle distingue trois étapes : l'intériorisation, la condensation et la réification.

**Référence :** Anna Sfard, *On the Dual Nature of Mathematical Conceptions: Reflections on Processes and Objects as Different Sides of the Same Coin*, Educational Studies in Mathematics, vol. 22, p. 1–36, 1991. [DOI](https://doi.org/10.1007/BF00302715).

## 2. Piaget : l'intelligence s'applique à ses propres productions

Jean Piaget va encore plus loin avec son concept d'**abstraction réfléchissante**.

Il distingue deux mécanismes :

- L'abstraction empirique : extraire des propriétés des objets du monde.
- L'abstraction réfléchissante : extraire des propriétés de nos propres opérations intellectuelles et les réorganiser à un niveau supérieur.

Par exemple, l'enfant apprend à additionner des nombres. Puis il découvre que l'ordre des nombres ne change pas le résultat de l'addition. Il ne réfléchit plus seulement aux nombres, mais aux propriétés de l'opération elle-même.

La commutativité peut ensuite être étudiée indépendamment de l'addition, dans d'autres structures mathématiques.

L'intelligence prend donc ses propres constructions pour nouveaux objets d'investigation.

**Référence :** Jean Piaget et collaborateurs, *Recherches sur l'abstraction réfléchissante*, Presses universitaires de France, 1977, tomes I et II.

- [Début de la première partie : L'abstraction logico-arithmétique ou algébrique](https://www.unige.ch/piaget/piaget1977RARA_01).
- [Conclusions générales](https://www.unige.ch/piaget/piaget1977RARB_16?action=print).

Ces textes sont accessibles gratuitement sur le site de l'Université de Genève. C'est probablement la référence psychologique la plus proche de ce qui est décrit ici.

## 3. La théorie des catégories : une récursivité formalisée

En 1998, John Baez et James Dolan ont étudié un mécanisme appelé **catégorification**.

Il consiste à remplacer certaines structures mathématiques par des structures plus riches, en passant notamment des ensembles aux catégories, des fonctions aux foncteurs, et des égalités entre fonctions à des isomorphismes naturels entre foncteurs.

Mais ce processus peut lui-même être itéré.

```text
0-catégorie       A                 B        Objets

1-catégorie       A ────── f ─────→ B        Morphismes

                         f
2-catégorie       A ╭─────────────→╮ B       Morphismes entre
                    │      ⇓ α     │         morphismes
                    ╰─────────────→╯
                         g

                         f
3-catégorie       A ╭─────────────→╮ B       Morphismes d'ordre
                    │  ⇓ α  ⇒  ⇓ β │         supérieur
                    ╰─────────────→╯
                         g
```

*Illustration simplifiée de la hiérarchie des n-catégories : dans la dernière ligne, une 3-cellule relie deux 2-cellules compatibles, notées α et β.*

On retrouve ainsi des objets, des morphismes entre objets, des morphismes entre morphismes, et ainsi de suite.

C'est une réalisation mathématique rigoureuse de l'idée selon laquelle **une relation peut devenir un objet au niveau d'abstraction supérieur**. Plus précisément, une cellule peut elle-même être reliée à une autre cellule par une cellule de dimension supérieure ; cela ne démontre pas une invariance d'échelle fractale au sens géométrique.

**Référence :** John C. Baez et James Dolan, *Categorification*, dans *Higher Category Theory*, Contemporary Mathematics, vol. 230, American Mathematical Society, p. 1–36, 1998. [Article intégral sur arXiv](https://arxiv.org/abs/math/9802029).

## 4. Hofstadter : l'analogie au cœur de l'intelligence

Douglas Hofstadter défend, avec Emmanuel Sander, une thèse selon laquelle l'analogie n'est pas simplement un outil de raisonnement parmi d'autres : elle constitue un mécanisme fondamental de la formation des concepts.

Prenons le concept de centre :

| Domaine | Manifestation du concept |
|---|---|
| Géométrie | Centre d'un cercle |
| Astronomie | Centre de gravité |
| Politique | Centre du pouvoir |
| Psychologie | Centre d'attention |
| Informatique | Nœud central d'un réseau |
| Épistémologie | Concept central d'une théorie |

Le substrat change, mais certaines relations structurelles peuvent être reconnues et réutilisées.

Hofstadter soutient que notre pensée effectue continuellement de telles analogies, à plusieurs niveaux d'abstraction.

Dedre Gentner a proposé une théorie plus formalisée de ce mécanisme : la *Structure-Mapping Theory*. L'analogie repose principalement sur la correspondance des relations plutôt que sur la ressemblance superficielle des objets.

**Références :**

- Douglas Hofstadter et Emmanuel Sander, *L'Analogie, cœur de la pensée*, Odile Jacob, 2013. [Éditeur](https://www.odilejacob.fr/catalogue/sciences/neurosciences/analogie-coeur-de-la-pensee_9782738124739.php).
- Dedre Gentner, *Structure-Mapping: A Theoretical Framework for Analogy*, Cognitive Science, vol. 7, p. 155–170, 1983. [Article](https://doi.org/10.1207/s15516709cog0702_3).

## 5. Andrew Abbott : la structure fractale des connaissances

C'est une référence particulièrement frappante, car Abbott emploie explicitement le concept de fractale pour étudier l'organisation des connaissances.

Dans son ouvrage *Chaos of Disciplines*, le sociologue Andrew Abbott développe la notion de **distinctions fractales**.

Il observe que les grandes oppositions intellectuelles se reproduisent à l'intérieur même des courants qu'elles permettent de distinguer.

Par exemple, une discipline peut se diviser entre recherche théorique et recherche appliquée. Mais chacun de ces deux courants peut à son tour se diviser selon une distinction analogue.

```text
                         Discipline
                       /            \
                      /              \
                Théorique           Appliquée
                /       \            /       \
               /         \          /         \
          Théorique   Appliquée  Théorique   Appliquée
            /  \        /  \       /  \        /  \
           …    …      …    …     …    …      …    …
```

*Illustration du principe des distinctions fractales d'Abbott, et non reproduction d'un schéma de son livre.*

La distinction ne disparaît pas lorsqu'on change d'échelle : elle réapparaît sous une forme nouvelle.

Abbott applique notamment cette idée aux oppositions entre positivisme et interprétation, ainsi qu'aux débats méthodologiques dans les sciences sociales.

**Référence :** Andrew Abbott, *Chaos of Disciplines*, University of Chicago Press, 2001, 248 pages. Voir particulièrement les chapitres 1 (*The Chaos of Disciplines*) et 6 (*Self-Similar Social Structures*), ainsi que l'annexe *Fractal Scales*. [Présentation et sommaire de l'éditeur](https://press.uchicago.edu/ucp/books/book/chicago/C/bo3641851.html).

Cette référence correspond directement à l'intuition selon laquelle les mêmes distinctions conceptuelles peuvent se reproduire à plusieurs échelles, au-delà des mathématiques.

## 6. En physique : le groupe de renormalisation

Il existe en physique un mécanisme qui ressemble étonnamment à cette idée, mais qui possède cette fois un formalisme mathématique précis.

Prenons le modèle d'Ising, dans lequel chaque spin interagit avec ses voisins.

On peut regrouper plusieurs spins en un bloc, puis considérer ce bloc comme un nouveau spin effectif. On peut ensuite répéter l'opération.

```text
64 spins (8 × 8)                16 blocs (4 × 4)          4 super-blocs (2 × 2)

+ + │ − − │ + + │ − +
+ − │ − − │ + − │ + +               + − + +
────┼─────┼─────┼────               − + − −                   + +
− − │ + + │ − − │ − −     →         + − + −         →         − +
− + │ + − │ − + │ − −               + + − +
────┼─────┼─────┼────
+ + │ − − │ + + │ − −
+ − │ − + │ + − │ − +
────┼─────┼─────┼────
+ + │ + + │ − − │ + +
− + │ − − │ + − │ + −
```

*Principe simplifié du changement d'échelle par regroupement. Le dessin est illustratif : il ne spécifie pas une règle de décision pour les égalités, ni ne constitue une simulation numérique du modèle d'Ising.*

On élimine certains détails microscopiques tout en cherchant à conserver les propriétés pertinentes du système.

Au voisinage d'un point critique, certaines propriétés statistiques deviennent invariantes sous changement d'échelle (au sens asymptotique pertinent).

Ce mécanisme présente une ressemblance avec la conceptualisation : **oublier certains détails pour conserver une structure pertinente, puis recommencer à un niveau supérieur.**

**Référence :** Kenneth G. Wilson, *The Renormalization Group and Critical Phenomena*, Reviews of Modern Physics, vol. 55, p. 583–600, 1983. [Article scientifique](https://doi.org/10.1103/RevModPhys.55.583).

La différence fondamentale est que l'invariance d'échelle physique est mesurable. Son équivalent cognitif reste à établir.

## 7. Peut-on vérifier expérimentalement l'hypothèse ?

Deux études sont particulièrement pertinentes.

### Srayan Datta et Eytan Adar (2018)

Les auteurs ont construit des réseaux hiérarchiques de concepts scientifiques en informatique. Ils ont observé certaines distributions en lois de puissance, notamment pour le degré des nœuds et la taille des composantes, et proposé un modèle génératif de l'évolution des concepts.

*A Generative Model for Scientific Concept Hierarchies*, PLOS ONE, 13(2), 2018, e0193331. [Article intégral](https://doi.org/10.1371/journal.pone.0193331).

### Kara Kedrick, Ekaterina Levitskaya et Russell J. Funk (2024)

Les auteurs ont analysé plus de 2,6 millions de publications scientifiques sur cinq décennies. Ils étudient la formation de noyaux conceptuels relativement stables autour desquels se développent des concepts périphériques. Ils analysent aussi le lien entre le renouvellement des concepts du noyau et l'innovation scientifique.

*Conceptual Structure and the Growth of Scientific Knowledge*, Nature Human Behaviour, vol. 8, 2024. [Article scientifique](https://doi.org/10.1038/s41562-024-01957-x) ; [prépublication](https://arxiv.org/abs/2204.09747).

Ces résultats ne démontrent pas la fractalité de la connaissance, mais ils montrent qu'il est possible d'étudier quantitativement sa structure et son évolution.

### Chaoming Song, Shlomo Havlin et Hernán A. Makse (2005)

Pour tester spécifiquement la fractalité, on pourrait s'inspirer des travaux suivants :

*Self-Similarity of Complex Networks*, Nature, vol. 433, p. 392–395, 2005. [Article](https://doi.org/10.1038/nature03248) ; [article intégral sur arXiv](https://arxiv.org/abs/cond-mat/0503078).

**Précision méthodologique :** la présence d'une loi de puissance dans une distribution de degrés ne suffit pas à démontrer qu'un réseau est fractal. Il faudrait vérifier séparément son autosimilarité sous une transformation d'échelle bien définie.

## 8. Tentative de formalisation de l'intuition

La proposition suivante est une synthèse personnelle de la discussion. Elle ne constitue pas une théorie scientifique établie.

Supposons un espace de concepts $\mathcal C_0$ et un opérateur d'abstraction $\mathcal A$.

$$
\mathcal C_{n+1}=\mathcal A(\mathcal C_n)
$$

Cet opérateur effectuerait quatre opérations : identification des régularités, élimination des détails non pertinents, réification de la structure obtenue et construction de nouvelles relations.

```text
┌──────────────────────────────────────┐
│        Objets et relations           │◄──────────────┐
│               Observer               │               │
└──────────────────┬───────────────────┘               │
                   ↓                                   │
┌──────────────────────────────────────┐               │
│        Régularités communes          │               │
│               Abstraire              │               │
└──────────────────┬───────────────────┘               │
                   ↓                                   │ Itération
┌──────────────────────────────────────┐               │
│          Nouveau concept             │               │
│                Réifier               │               │
└──────────────────┬───────────────────┘               │
                   ↓                                   │
┌──────────────────────────────────────┐               │
│         Nouvelles relations          │               │
│               Composer               ├───────────────┘
└──────────────────────────────────────┘
```

Si l'opérateur conserve certains motifs structurels à travers ses itérations, alors on pourrait parler d'une forme d'autosimilarité conceptuelle.

Il faudrait néanmoins définir une mesure de similarité entre les espaces, établir ce qui reste invariant et vérifier empiriquement que le phénomène n'est pas simplement une conséquence de notre manière de classer les connaissances.

La formule est à ce stade un schéma d'itération, et non une loi démontrée : une définition de l'espace des concepts et de l'opérateur, y compris leurs domaines et codomaines, reste nécessaire.

## 9. Les lectures à privilégier

### Andrew Abbott — *Chaos of Disciplines* (2001)

Le plus proche de l'intuition d'autosimilarité des connaissances au-delà des mathématiques.

[University of Chicago Press](https://press.uchicago.edu/ucp/books/book/chicago/C/bo3641851.html).

### Jean Piaget — *Recherches sur l'abstraction réfléchissante* (1977)

Pour comprendre le mécanisme récursif de construction des concepts.

[Première partie, Université de Genève](https://www.unige.ch/piaget/piaget1977RARA_01) ; [conclusions générales](https://www.unige.ch/piaget/piaget1977RARB_16?action=print).

### Douglas Hofstadter et Emmanuel Sander — *L'Analogie, cœur de la pensée* (2013)

Pour comprendre pourquoi les mêmes structures se retrouvent dans des domaines très différents.

[Odile Jacob](https://www.odilejacob.fr/catalogue/sciences/neurosciences/analogie-coeur-de-la-pensee_9782738124739.php).

### Susan Carey — *The Origin of Concepts* (2009)

Pour comprendre comment de nouveaux systèmes conceptuels, plus expressifs que les précédents, peuvent émerger. Une lecture qui permet également de nuancer l'hypothèse.

[Oxford University Press](https://academic.oup.com/book/12686).

## 10. La portée philosophique

Cela rejoint directement la réflexion précédente sur la réalité comme espace de tous les possibles.

Imaginons que l'intelligence soit une structure ayant émergé de cet espace et possédant la capacité de l'explorer. Au cours de son exploration, elle produit des représentations abstraites, qui deviennent elles-mêmes de nouveaux espaces à explorer.

Elle peut donc explorer :

- La réalité.
- Les structures de la réalité.
- L'espace des structures possibles.
- Les relations entre ces espaces.
- Les principes qui gouvernent ces relations.

Et ainsi de suite.

Ce qui est fascinant dans cette hypothèse, c'est que l'abstraction réalise simultanément deux opérations apparemment contradictoires :

**Elle réduit la quantité d'informations en supprimant des détails, mais augmente l'espace des possibilités en permettant de nouvelles constructions.**

La notion d'espace vectoriel, par exemple, est beaucoup plus pauvre en détails qu'une description exhaustive des fonctions continues. Pourtant, elle ouvre un univers mathématique infiniment plus vaste : les espaces de fonctions ne sont plus qu'une famille particulière parmi les structures auxquelles la notion s'applique. Il s'agit ici d'une extension du domaine d'application et de la puissance expressive, pas d'une comparaison démontrée de cardinalités.

L'abstraction serait alors une forme de **compression générative** : perdre de l'information particulière pour gagner de la puissance conceptuelle.

C'est peut-être là que réside la partie la plus féconde de l'intuition. La littérature examinée documente plusieurs composantes de cette idée, mais aucune des références réunies ici ne démontre que toute conceptualisation obéit à une loi fractale universelle. Cela demeure une hypothèse à construire et à éprouver.

---

# Bibliographie

Les références principales ont été revérifiées à partir des notices d'éditeurs, des DOI, des archives universitaires ou des dépôts de prépublications. Cette vérification bibliographique ne constitue pas une lecture exhaustive de tous les ouvrages ni une validation indépendante de tous leurs résultats.

1. **Sfard, Anna (1991).** On the Dual Nature of Mathematical Conceptions: Reflections on Processes and Objects as Different Sides of the Same Coin. *Educational Studies in Mathematics*, 22, 1–36. [DOI : 10.1007/BF00302715](https://doi.org/10.1007/BF00302715).
2. **Piaget, Jean et collaborateurs (1977).** *Recherches sur l'abstraction réfléchissante*. Tome I : L'abstraction des relations logico-arithmétiques ; tome II : L'abstraction de l'ordre et des relations spatiales. Presses universitaires de France. [Première partie du tome I](https://www.unige.ch/piaget/piaget1977RARA_01) ; [tome II](https://www.unige.ch/piaget/piaget1977RARB) ; [conclusions générales](https://www.unige.ch/piaget/piaget1977RARB_16?action=print).
3. **Baez, John C. et Dolan, James (1998).** Categorification. Dans *Higher Category Theory*, Contemporary Mathematics, 230, 1–36. American Mathematical Society. [arXiv:math/9802029](https://arxiv.org/abs/math/9802029) ; [volume collectif](https://doi.org/10.1090/conm/230).
4. **Hofstadter, Douglas et Sander, Emmanuel (2013).** *L'Analogie, cœur de la pensée*. Odile Jacob. [Éditeur](https://www.odilejacob.fr/catalogue/sciences/neurosciences/analogie-coeur-de-la-pensee_9782738124739.php).
5. **Gentner, Dedre (1983).** Structure-Mapping: A Theoretical Framework for Analogy. *Cognitive Science*, 7(2), 155–170. [DOI : 10.1207/s15516709cog0702_3](https://doi.org/10.1207/s15516709cog0702_3).
6. **Abbott, Andrew (2001).** *Chaos of Disciplines*. University of Chicago Press. [Éditeur et table des matières](https://press.uchicago.edu/ucp/books/book/chicago/C/bo3641851.html).
7. **Wilson, Kenneth G. (1983).** The Renormalization Group and Critical Phenomena. *Reviews of Modern Physics*, 55, 583–600. [DOI : 10.1103/RevModPhys.55.583](https://doi.org/10.1103/RevModPhys.55.583).
8. **Datta, Srayan et Adar, Eytan (2018).** A Generative Model for Scientific Concept Hierarchies. *PLOS ONE*, 13(2), e0193331. [DOI : 10.1371/journal.pone.0193331](https://doi.org/10.1371/journal.pone.0193331).
9. **Kedrick, Kara, Levitskaya, Ekaterina et Funk, Russell J. (2024).** Conceptual Structure and the Growth of Scientific Knowledge. *Nature Human Behaviour*, 8. [DOI : 10.1038/s41562-024-01957-x](https://doi.org/10.1038/s41562-024-01957-x) ; [arXiv:2204.09747](https://arxiv.org/abs/2204.09747).
10. **Song, Chaoming, Havlin, Shlomo et Makse, Hernán A. (2005).** Self-Similarity of Complex Networks. *Nature*, 433, 392–395. [DOI : 10.1038/nature03248](https://doi.org/10.1038/nature03248) ; [arXiv:cond-mat/0503078](https://arxiv.org/abs/cond-mat/0503078).
11. **Carey, Susan (2009).** *The Origin of Concepts*. Oxford University Press. [Éditeur](https://academic.oup.com/book/12686).

---

*Fin du dossier. L'hypothèse d'une loi fractale universelle de la conceptualisation reste ouverte ; les analogies mathématiques, physiques, cognitives et sociologiques ci-dessus fournissent des pistes pour la formuler et la mettre à l'épreuve, non une démonstration.*
