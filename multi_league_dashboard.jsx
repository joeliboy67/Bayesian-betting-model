import { useState, useEffect } from "react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell, ScatterChart, Scatter, ZAxis, CartesianGrid, Legend } from "recharts";

const D = {
"Premier League":{f:"\u{1F3F4}\u{E0067}\u{E0062}\u{E0065}\u{E006E}\u{E0067}\u{E007F}",c:"England",n:20,tg:823,tm:301,apm:2.73,hw:42,dw:27,aw:31,ha:1.18,r:[
{t:"Arsenal",a:1.44,d:0.52,p:2.77,gp:31,w:21,dr:7,l:3,gf:61,ga:22,pt:70,co:5.84,so:4.94,ha:1.06,sc:"V. Gyökeres",gl:11,sp:"V. Gyökeres",sg:1.73},
{t:"Man City",a:1.46,d:0.68,p:2.14,gp:30,w:18,dr:7,l:5,gf:60,ga:28,pt:61,co:5.77,so:5.23,ha:1.07,sc:"E. Haaland",gl:22,sp:"E. Haaland",sg:1.83},
{t:"Man United",a:1.32,d:1.00,p:1.32,gp:30,w:15,dr:9,l:6,gf:54,ga:41,pt:54,co:4.47,so:5.77,ha:1.08,sc:"B. Fernandes",gl:12,sp:"B. Fernandes",sg:2.02},
{t:"Aston Villa",a:0.98,d:0.90,p:1.08,gp:30,w:15,dr:6,l:9,gf:40,ga:37,pt:51,co:5.33,so:4.27,ha:1.05,sc:"O. Watkins",gl:10,sp:"O. Watkins",sg:1.49},
{t:"Liverpool",a:1.19,d:0.98,p:1.23,gp:30,w:14,dr:7,l:9,gf:49,ga:40,pt:49,co:5.90,so:4.50,ha:1.05,sc:"M. Salah",gl:14,sp:"M. Salah",sg:1.57},
{t:"Chelsea",a:1.29,d:0.85,p:1.51,gp:30,w:13,dr:9,l:8,gf:53,ga:35,pt:48,co:6.13,so:4.70,ha:1.05,sc:"N. Jackson",gl:13,sp:"N. Jackson",sg:1.65},
{t:"Brentford",a:1.12,d:1.02,p:1.10,gp:30,w:13,dr:6,l:11,gf:46,ga:42,pt:45,co:4.87,so:4.00,ha:1.05,sc:"B. Mbeumo",gl:14,sp:"B. Mbeumo",sg:1.40},
{t:"Everton",a:0.83,d:0.85,p:0.97,gp:30,w:12,dr:7,l:11,gf:34,ga:35,pt:43,co:4.40,so:3.40,ha:1.05,sc:"I. Calvert-Lewin",gl:8,sp:"I. Calvert-Lewin",sg:1.19},
{t:"Newcastle",a:1.05,d:1.05,p:1.00,gp:30,w:12,dr:6,l:12,gf:43,ga:43,pt:42,co:6.53,so:4.73,ha:1.07,sc:"A. Isak",gl:12,sp:"A. Isak",sg:1.66},
{t:"Bournemouth",a:1.07,d:1.12,p:0.96,gp:30,w:9,dr:14,l:7,gf:44,ga:46,pt:41,co:5.70,so:4.80,ha:1.05,sc:"J. Kluivert",gl:10,sp:"J. Kluivert",sg:1.68},
{t:"Fulham",a:0.98,d:1.05,p:0.93,gp:30,w:12,dr:5,l:13,gf:40,ga:43,pt:41,co:4.70,so:3.60,ha:1.07,sc:"R. Jimenez",gl:9,sp:"R. Jimenez",sg:1.26},
{t:"Brighton",a:0.95,d:0.88,p:1.08,gp:30,w:10,dr:10,l:10,gf:39,ga:36,pt:40,co:4.77,so:4.37,ha:1.05,sc:"J. Pedro",gl:8,sp:"J. Pedro",sg:1.53},
{t:"Sunderland",a:0.73,d:0.85,p:0.86,gp:30,w:10,dr:10,l:10,gf:30,ga:35,pt:40,co:3.57,so:3.17,ha:1.07,sc:"W. Beier",gl:6,sp:"W. Beier",sg:1.11},
{t:"Crystal Palace",a:0.80,d:0.85,p:0.94,gp:30,w:10,dr:9,l:11,gf:33,ga:35,pt:39,co:4.30,so:3.63,ha:1.05,sc:"J-P. Mateta",gl:7,sp:"J-P. Mateta",sg:1.27},
{t:"Leeds",a:0.90,d:1.17,p:0.77,gp:30,w:7,dr:11,l:12,gf:37,ga:48,pt:32,co:4.47,so:3.87,ha:1.08,sc:"J. Piroe",gl:8,sp:"J. Piroe",sg:1.35},
{t:"Tottenham",a:0.98,d:1.15,p:0.85,gp:30,w:7,dr:9,l:14,gf:40,ga:47,pt:30,co:4.93,so:3.83,ha:1.05,sc:"D. Solanke",gl:9,sp:"D. Solanke",sg:1.34},
{t:"West Ham",a:0.88,d:1.34,p:0.65,gp:30,w:7,dr:8,l:15,gf:36,ga:55,pt:29,co:5.00,so:3.43,ha:1.05,sc:"J. Bowen",gl:8,sp:"J. Bowen",sg:1.20},
{t:"Nott'm Forest",a:0.68,d:1.05,p:0.65,gp:30,w:7,dr:8,l:15,gf:28,ga:43,pt:29,co:5.47,so:3.87,ha:1.05,sc:"C. Wood",gl:6,sp:"C. Wood",sg:1.35},
{t:"Burnley",a:0.78,d:1.41,p:0.55,gp:30,w:4,dr:8,l:18,gf:32,ga:58,pt:20,co:3.50,so:2.90,ha:1.05,sc:"L. Brownhill",gl:5,sp:"L. Brownhill",sg:1.01},
{t:"Wolves",a:0.57,d:1.27,p:0.44,gp:31,w:3,dr:8,l:20,gf:24,ga:54,pt:17,co:3.23,so:3.26,ha:1.05,sc:"M. Cunha",gl:5,sp:"M. Cunha",sg:1.14},
]},
"La Liga":{f:"\uD83C\uDDEA\uD83C\uDDF8",c:"Spain",n:20,tg:717,tm:269,apm:2.67,hw:47,dw:26,aw:27,ha:1.244,r:[
{t:"Barcelona",a:2.05,d:.94,p:2.44,gp:27,w:22,dr:1,l:4,gf:60,ga:22,pt:67,co:5.62,so:4.57,sc:"R. Lewandowski",gl:16,sp:"L. Yamal",sg:2.67},
{t:"Real Madrid",a:1.95,d:.97,p:2.31,gp:27,w:20,dr:3,l:4,gf:57,ga:23,pt:63,co:5.56,so:4.50,sc:"K. Mbappe",gl:19,sp:"K. Mbappe",sg:3.30},
{t:"Atletico Madrid",a:1.61,d:1.05,p:1.90,gp:27,w:16,dr:6,l:5,gf:48,ga:28,pt:54,co:5.32,so:4.23,sc:"A. Sorloth",gl:12,sp:"J. Alvarez",sg:2.22},
{t:"Villarreal",a:1.61,d:1.05,p:1.90,gp:27,w:17,dr:3,l:7,gf:48,ga:28,pt:54,co:5.32,so:4.23,sc:"A. Baena",gl:9,sp:"Pepe",sg:1.89},
{t:"Real Betis",a:1.49,d:1.18,p:1.65,gp:27,w:11,dr:10,l:6,gf:39,ga:32,pt:43,co:5.08,so:4.00,sc:"G. Rodriguez",gl:8,sp:"G. Rodriguez",sg:1.70},
{t:"Celta Vigo",a:1.43,d:1.24,p:1.52,gp:27,w:10,dr:10,l:7,gf:37,ga:34,pt:40,co:4.96,so:3.87,sc:"I. Aspas",gl:8,sp:"I. Aspas",sg:1.78},
{t:"Espanyol",a:1.36,d:1.30,p:1.40,gp:27,w:10,dr:7,l:10,gf:35,ga:36,pt:37,co:4.84,so:3.74,sc:"J. Puado",gl:7,sp:"J. Puado",sg:1.56},
{t:"Real Sociedad",a:1.33,d:1.33,p:1.33,gp:27,w:9,dr:8,l:10,gf:34,ga:37,pt:35,co:4.78,so:3.67,sc:"T. Kubo",gl:7,sp:"T. Kubo",sg:1.63},
{t:"Getafe",a:1.36,d:1.30,p:1.40,gp:27,w:10,dr:5,l:12,gf:35,ga:36,pt:35,co:4.84,so:3.74,sc:"B. Mayoral",gl:6,sp:"B. Mayoral",sg:1.52},
{t:"Athletic Bilbao",a:1.36,d:1.30,p:1.40,gp:27,w:10,dr:5,l:12,gf:35,ga:36,pt:35,co:4.84,so:3.74,sc:"I. Williams",gl:7,sp:"I. Williams",sg:1.59},
{t:"Osasuna",a:1.33,d:1.33,p:1.33,gp:27,w:9,dr:7,l:11,gf:34,ga:37,pt:34,co:4.78,so:3.67,sc:"A. Budimir",gl:8,sp:"A. Budimir",sg:1.70},
{t:"Valencia",a:1.30,d:1.36,p:1.27,gp:27,w:8,dr:8,l:11,gf:33,ga:38,pt:32,co:4.72,so:3.60,sc:"H. Duro",gl:6,sp:"H. Duro",sg:1.48},
{t:"Rayo Vallecano",a:1.27,d:1.40,p:1.21,gp:27,w:7,dr:10,l:10,gf:32,ga:39,pt:31,co:4.66,so:3.54,sc:"S. Camello",gl:5,sp:"S. Camello",sg:1.41},
{t:"Sevilla",a:1.30,d:1.36,p:1.27,gp:27,w:8,dr:7,l:12,gf:33,ga:38,pt:31,co:4.72,so:3.60,sc:"L. Ocampos",gl:5,sp:"L. Ocampos",sg:1.44},
{t:"Girona",a:1.27,d:1.40,p:1.21,gp:27,w:7,dr:10,l:10,gf:32,ga:39,pt:31,co:4.66,so:3.54,sc:"A. Stuani",gl:5,sp:"B. Gil",sg:1.37},
{t:"Alaves",a:1.24,d:1.43,p:1.15,gp:27,w:7,dr:6,l:14,gf:31,ga:40,pt:27,co:4.60,so:3.48,sc:"C. Protesoni",gl:4,sp:"C. Protesoni",sg:1.30},
{t:"Elche",a:1.18,d:1.49,p:1.02,gp:27,w:5,dr:11,l:11,gf:29,ga:42,pt:26,co:4.48,so:3.35,sc:"P. Milla",gl:4,sp:"P. Milla",sg:1.26},
{t:"Mallorca",a:1.21,d:1.46,p:1.08,gp:27,w:6,dr:7,l:14,gf:30,ga:41,pt:25,co:4.54,so:3.41,sc:"V. Muriqi",gl:5,sp:"V. Muriqi",sg:1.44},
{t:"Levante",a:1.18,d:1.49,p:1.02,gp:27,w:5,dr:7,l:15,gf:29,ga:42,pt:22,co:4.48,so:3.35,sc:"R. de Tomas",gl:4,sp:"R. de Tomas",sg:1.30},
{t:"Real Oviedo",a:1.08,d:1.58,p:0.83,gp:27,w:3,dr:9,l:15,gf:26,ga:45,pt:18,co:4.30,so:3.16,sc:"Y. Barcenas",gl:3,sp:"Y. Barcenas",sg:1.11},
]},
"Serie A":{f:"\uD83C\uDDEE\uD83C\uDDF9",c:"Italy",n:20,tg:716,tm:280,apm:2.56,hw:43,dw:28,aw:29,ha:1.186,r:[
{t:"Inter Milan",a:2.11,d:.98,p:2.41,gp:28,w:22,dr:1,l:5,gf:64,ga:24,pt:67,co:6.07,so:5.27,sc:"L. Martinez",gl:14,sp:"L. Martinez",sg:2.48},
{t:"AC Milan",a:1.49,d:.81,p:1.96,gp:28,w:17,dr:9,l:2,gf:45,ga:20,pt:60,co:5.00,so:4.12,sc:"R. Leao",gl:10,sp:"C. Pulisic",sg:2.07},
{t:"Napoli",a:1.56,d:1.01,p:1.82,gp:28,w:17,dr:5,l:6,gf:45,ga:27,pt:56,co:5.00,so:4.12,sc:"R. Lukaku",gl:11,sp:"R. Lukaku",sg:2.04},
{t:"Como",a:1.50,d:1.04,p:1.73,gp:28,w:14,dr:9,l:5,gf:43,ga:28,pt:51,co:4.89,so:3.99,sc:"N. Paz",gl:11,sp:"N. Paz",sg:2.14},
{t:"Juventus",a:1.50,d:1.07,p:1.70,gp:28,w:14,dr:8,l:6,gf:43,ga:29,pt:50,co:4.89,so:3.99,sc:"R. Hojlund",gl:10,sp:"D. Vlahovic",sg:2.11},
{t:"Roma",a:1.47,d:1.10,p:1.64,gp:28,w:16,dr:3,l:9,gf:42,ga:30,pt:51,co:4.83,so:3.93,sc:"P. Dybala",gl:9,sp:"P. Dybala",sg:1.89},
{t:"Atalanta",a:1.44,d:1.10,p:1.61,gp:28,w:12,dr:10,l:6,gf:41,ga:30,pt:46,co:4.77,so:3.87,sc:"C. De Ketelaere",gl:9,sp:"C. De Ketelaere",sg:1.86},
{t:"Bologna",a:1.32,d:1.25,p:1.34,gp:28,w:11,dr:6,l:11,gf:37,ga:35,pt:39,co:4.55,so:3.63,sc:"S. Castro",gl:7,sp:"S. Castro",sg:1.57},
{t:"Sassuolo",a:1.32,d:1.25,p:1.34,gp:28,w:11,dr:5,l:12,gf:37,ga:35,pt:38,co:4.55,so:3.63,sc:"D. Berardi",gl:7,sp:"D. Berardi",sg:1.64},
{t:"Lazio",a:1.28,d:1.28,p:1.28,gp:28,w:9,dr:10,l:9,gf:36,ga:36,pt:37,co:4.49,so:3.57,sc:"V. Castellanos",gl:7,sp:"V. Castellanos",sg:1.60},
{t:"Udinese",a:1.28,d:1.32,p:1.25,gp:28,w:10,dr:6,l:12,gf:36,ga:37,pt:36,co:4.49,so:3.57,sc:"F. Thauvin",gl:6,sp:"F. Thauvin",sg:1.48},
{t:"Parma",a:1.22,d:1.35,p:1.16,gp:28,w:8,dr:10,l:10,gf:34,ga:38,pt:34,co:4.38,so:3.45,sc:"D. Man",gl:6,sp:"D. Man",sg:1.43},
{t:"Genoa",a:1.19,d:1.38,p:1.10,gp:28,w:7,dr:9,l:12,gf:33,ga:39,pt:30,co:4.32,so:3.39,sc:"A. Pinamonti",gl:5,sp:"A. Pinamonti",sg:1.36},
{t:"Cagliari",a:1.19,d:1.38,p:1.10,gp:28,w:7,dr:9,l:12,gf:33,ga:39,pt:30,co:4.32,so:3.39,sc:"R. Piccoli",gl:5,sp:"R. Piccoli",sg:1.33},
{t:"Torino",a:1.22,d:1.35,p:1.16,gp:28,w:8,dr:6,l:14,gf:34,ga:38,pt:30,co:4.38,so:3.45,sc:"A. Sanabria",gl:5,sp:"A. Sanabria",sg:1.39},
{t:"Lecce",a:1.16,d:1.41,p:1.04,gp:28,w:7,dr:6,l:15,gf:32,ga:40,pt:27,co:4.26,so:3.33,sc:"N. Krstovic",gl:5,sp:"N. Krstovic",sg:1.36},
{t:"Fiorentina",a:1.10,d:1.47,p:0.92,gp:28,w:5,dr:10,l:13,gf:30,ga:42,pt:25,co:4.14,so:3.21,sc:"M. Kean",gl:4,sp:"M. Kean",sg:1.29},
{t:"Cremonese",a:1.10,d:1.47,p:0.92,gp:28,w:5,dr:9,l:14,gf:30,ga:42,pt:24,co:4.14,so:3.21,sc:"F. Vazquez",gl:4,sp:"F. Vazquez",sg:1.21},
{t:"Hellas Verona",a:1.01,d:1.56,p:0.73,gp:28,w:3,dr:9,l:16,gf:27,ga:45,pt:18,co:3.97,so:3.03,sc:"C. Tengstedt",gl:3,sp:"C. Tengstedt",sg:1.14},
{t:"Pisa",a:0.89,d:1.68,p:0.49,gp:28,w:1,dr:12,l:15,gf:23,ga:49,pt:15,co:3.74,so:2.79,sc:"N. Bonfanti",gl:2,sp:"N. Bonfanti",sg:0.96},
]},
"Bundesliga":{f:"\uD83C\uDDE9\uD83C\uDDEA",c:"Germany",n:18,tg:641,tm:225,apm:2.85,hw:44,dw:24,aw:32,ha:1.169,r:[
{t:"Bayern Munich",a:2.09,d:.90,p:2.62,gp:25,w:21,dr:3,l:1,gf:58,ga:19,pt:66,co:6.13,so:5.50,sc:"H. Kane",gl:30,sp:"H. Kane",sg:3.60},
{t:"Borussia Dortmund",a:1.90,d:1.07,p:2.25,gp:25,w:16,dr:7,l:2,gf:52,ga:24,pt:55,co:5.87,so:5.18,sc:"S. Guirassy",gl:12,sp:"S. Guirassy",sg:2.36},
{t:"Hoffenheim",a:1.70,d:1.14,p:1.99,gp:25,w:15,dr:4,l:6,gf:47,ga:30,pt:49,co:5.62,so:4.88,sc:"A. Kramaric",gl:10,sp:"A. Kramaric",sg:2.00},
{t:"Stuttgart",a:1.67,d:1.17,p:1.92,gp:25,w:14,dr:5,l:6,gf:46,ga:31,pt:47,co:5.55,so:4.80,sc:"D. Undav",gl:16,sp:"D. Undav",sg:2.73},
{t:"RB Leipzig",a:1.67,d:1.17,p:1.92,gp:25,w:14,dr:5,l:6,gf:46,ga:31,pt:47,co:5.55,so:4.80,sc:"C. Baumgartner",gl:10,sp:"Y. Diomande",sg:2.00},
{t:"Bayer Leverkusen",a:1.60,d:1.24,p:1.79,gp:25,w:13,dr:5,l:7,gf:44,ga:33,pt:44,co:5.42,so:4.67,sc:"P. Schick",gl:9,sp:"F. Wirtz",sg:1.96},
{t:"Eintracht Frankfurt",a:1.47,d:1.37,p:1.52,gp:25,w:9,dr:8,l:8,gf:39,ga:37,pt:35,co:5.16,so:4.37,sc:"O. Marmoush",gl:8,sp:"O. Marmoush",sg:1.80},
{t:"Freiburg",a:1.47,d:1.37,p:1.52,gp:25,w:9,dr:7,l:9,gf:39,ga:37,pt:34,co:5.16,so:4.37,sc:"M. Gregoritsch",gl:7,sp:"M. Gregoritsch",sg:1.56},
{t:"Augsburg",a:1.37,d:1.47,p:1.32,gp:25,w:9,dr:4,l:12,gf:36,ga:40,pt:31,co:4.96,so:4.14,sc:"P. Tietz",gl:6,sp:"P. Tietz",sg:1.48},
{t:"Hamburger SV",a:1.34,d:1.50,p:1.26,gp:25,w:7,dr:8,l:10,gf:35,ga:41,pt:29,co:4.89,so:4.06,sc:"R. Glatzel",gl:6,sp:"R. Glatzel",sg:1.48},
{t:"Union Berlin",a:1.30,d:1.54,p:1.19,gp:25,w:7,dr:7,l:11,gf:34,ga:42,pt:28,co:4.83,so:3.98,sc:"B. Hollerbach",gl:5,sp:"B. Hollerbach",sg:1.36},
{t:"Monchengladbach",a:1.27,d:1.57,p:1.12,gp:25,w:6,dr:7,l:12,gf:33,ga:43,pt:25,co:4.76,so:3.91,sc:"H. Tabakovic",gl:8,sp:"H. Tabakovic",sg:1.72},
{t:"Werder Bremen",a:1.27,d:1.57,p:1.12,gp:25,w:6,dr:7,l:12,gf:33,ga:43,pt:25,co:4.76,so:3.91,sc:"M. Ducksch",gl:6,sp:"M. Ducksch",sg:1.44},
{t:"Cologne",a:1.24,d:1.60,p:1.06,gp:25,w:6,dr:6,l:13,gf:32,ga:44,pt:24,co:4.70,so:3.83,sc:"D. Lemperle",gl:5,sp:"D. Lemperle",sg:1.32},
{t:"Mainz",a:1.24,d:1.60,p:1.06,gp:25,w:5,dr:9,l:11,gf:32,ga:44,pt:24,co:4.70,so:3.83,sc:"N. Amiri",gl:10,sp:"N. Amiri",sg:1.96},
{t:"St. Pauli",a:1.24,d:1.60,p:1.06,gp:25,w:6,dr:6,l:13,gf:32,ga:44,pt:24,co:4.70,so:3.83,sc:"J. Eggestein",gl:5,sp:"J. Eggestein",sg:1.36},
{t:"Wolfsburg",a:1.17,d:1.67,p:0.92,gp:25,w:5,dr:5,l:15,gf:30,ga:46,pt:20,co:4.57,so:3.69,sc:"J. Wind",gl:4,sp:"J. Wind",sg:1.24},
{t:"Heidenheim",a:1.04,d:1.80,p:0.66,gp:25,w:3,dr:5,l:17,gf:26,ga:50,pt:14,co:4.30,so:3.39,sc:"M. Kaufmann",gl:3,sp:"M. Kaufmann",sg:1.08},
]},
"Ligue 1":{f:"\uD83C\uDDEB\uD83C\uDDF7",c:"France",n:18,tg:551,tm:225,apm:2.45,hw:43,dw:27,aw:30,ha:1.149,r:[
{t:"PSG",a:1.57,d:.87,p:1.92,gp:25,w:18,dr:3,l:4,gf:42,ga:20,pt:57,co:5.16,so:4.20,sc:"G. Ramos",gl:10,sp:"O. Dembele",sg:2.28},
{t:"Lens",a:1.57,d:.90,p:1.89,gp:25,w:18,dr:2,l:5,gf:42,ga:21,pt:56,co:5.16,so:4.20,sc:"M. Satriano",gl:10,sp:"M. Satriano",sg:2.00},
{t:"Marseille",a:1.44,d:1.04,p:1.62,gp:25,w:14,dr:4,l:7,gf:37,ga:26,pt:46,co:4.91,so:3.91,sc:"M. Greenwood",gl:14,sp:"M. Greenwood",sg:2.55},
{t:"Lyon",a:1.44,d:1.04,p:1.62,gp:25,w:14,dr:4,l:7,gf:37,ga:26,pt:46,co:4.91,so:3.91,sc:"L. Diaz",gl:13,sp:"L. Diaz",sg:2.44},
{t:"Rennes",a:1.40,d:1.07,p:1.56,gp:25,w:12,dr:7,l:6,gf:36,ga:27,pt:43,co:4.85,so:3.83,sc:"A. Kalimuendo",gl:9,sp:"A. Kalimuendo",sg:1.84},
{t:"Lille",a:1.34,d:1.10,p:1.46,gp:25,w:12,dr:5,l:8,gf:34,ga:28,pt:41,co:4.72,so:3.69,sc:"J. David",gl:9,sp:"J. David",sg:1.88},
{t:"Monaco",a:1.34,d:1.14,p:1.42,gp:25,w:12,dr:4,l:9,gf:34,ga:29,pt:40,co:4.72,so:3.69,sc:"F. Ben Ayed",gl:7,sp:"E. Akliouche",sg:1.64},
{t:"Strasbourg",a:1.27,d:1.17,p:1.32,gp:25,w:10,dr:6,l:9,gf:32,ga:30,pt:36,co:4.60,so:3.55,sc:"J. Panichelli",gl:12,sp:"J. Panichelli",sg:2.24},
{t:"Brest",a:1.27,d:1.17,p:1.32,gp:25,w:10,dr:6,l:9,gf:32,ga:30,pt:36,co:4.60,so:3.55,sc:"M. Ajorque",gl:7,sp:"M. Ajorque",sg:1.56},
{t:"Lorient",a:1.24,d:1.20,p:1.26,gp:25,w:8,dr:10,l:7,gf:31,ga:31,pt:34,co:4.53,so:3.48,sc:"A. Lauriente",gl:6,sp:"A. Lauriente",sg:1.48},
{t:"Angers",a:1.24,d:1.24,p:1.22,gp:25,w:9,dr:5,l:11,gf:31,ga:32,pt:32,co:4.53,so:3.48,sc:"E. Boisgard",gl:5,sp:"E. Boisgard",sg:1.32},
{t:"Toulouse",a:1.20,d:1.27,p:1.16,gp:25,w:8,dr:7,l:10,gf:30,ga:33,pt:31,co:4.47,so:3.41,sc:"T. Dallinga",gl:6,sp:"T. Dallinga",sg:1.44},
{t:"Paris FC",a:1.14,d:1.34,p:1.02,gp:25,w:6,dr:9,l:10,gf:28,ga:35,pt:27,co:4.34,so:3.27,sc:"M. Music",gl:4,sp:"M. Music",sg:1.20},
{t:"Le Havre",a:1.14,d:1.34,p:1.02,gp:25,w:6,dr:8,l:11,gf:28,ga:35,pt:26,co:4.34,so:3.27,sc:"A. Toure",gl:4,sp:"A. Toure",sg:1.20},
{t:"Nice",a:1.10,d:1.37,p:0.96,gp:25,w:6,dr:6,l:13,gf:27,ga:36,pt:24,co:4.28,so:3.20,sc:"E. Guessand",gl:5,sp:"E. Guessand",sg:1.36},
{t:"Auxerre",a:1.04,d:1.44,p:0.82,gp:25,w:4,dr:7,l:14,gf:25,ga:38,pt:19,co:4.15,so:3.06,sc:"H. Sakhi",gl:3,sp:"H. Sakhi",sg:1.08},
{t:"Nantes",a:1.00,d:1.47,p:0.76,gp:25,w:4,dr:5,l:16,gf:24,ga:39,pt:17,co:4.09,so:2.99,sc:"M. Simon",gl:3,sp:"M. Simon",sg:1.08},
{t:"Metz",a:0.94,d:1.54,p:0.62,gp:25,w:3,dr:4,l:18,gf:22,ga:41,pt:13,co:3.96,so:2.85,sc:"G. Mikautadze",gl:3,sp:"G. Mikautadze",sg:1.12},
]},
"Champions League":{f:"\uD83C\uDFC6",c:"Europe",n:16,tg:420,tm:152,apm:2.76,hw:44,dw:22,aw:34,ha:1.13,fx:[
{h:"Leverkusen",aw:"Arsenal",dt:"Wed 11 Mar"},{h:"Real Madrid",aw:"Man City",dt:"Wed 11 Mar"},
{h:"Bodo/Glimt",aw:"Sporting CP",dt:"Wed 11 Mar"},{h:"PSG",aw:"Chelsea",dt:"Wed 11 Mar"},
{h:"Sporting CP",aw:"Bodo/Glimt",dt:"Tue 17 Mar"},{h:"Man City",aw:"Real Madrid",dt:"Tue 17 Mar"},
{h:"Arsenal",aw:"Leverkusen",dt:"Tue 17 Mar"},{h:"Chelsea",aw:"PSG",dt:"Tue 17 Mar"},
],r:[
{t:"Arsenal",a:2.14,d:.88,p:2.65,gp:8,w:8,dr:0,l:0,gf:23,ga:4,pt:24,co:6.38,so:5.72,sc:"G. Martinelli",gl:6,sp:"B. Saka",sg:2.86},
{t:"Bayern Munich",a:2.36,d:.94,p:2.88,gp:8,w:7,dr:0,l:1,gf:24,ga:9,pt:21,co:6.24,so:5.56,sc:"H. Kane",gl:8,sp:"H. Kane",sg:3.50},
{t:"Tottenham",a:1.91,d:.94,p:2.42,gp:8,w:5,dr:2,l:1,gf:17,ga:7,pt:17,co:5.34,so:4.67,sc:"Richarlison",gl:4,sp:"S. Bergvall",sg:1.88},
{t:"Barcelona",a:2.27,d:1.43,p:2.30,gp:8,w:5,dr:1,l:2,gf:22,ga:14,pt:16,co:6.04,so:5.39,sc:"F. Lopez",gl:5,sp:"L. Yamal",sg:2.75},
{t:"Chelsea",a:1.91,d:1.03,p:2.33,gp:8,w:5,dr:1,l:2,gf:17,ga:8,pt:16,co:5.34,so:4.67,sc:"Estevao",gl:4,sp:"Joao Pedro",sg:2.25},
{t:"Sporting CP",a:1.82,d:1.03,p:2.24,gp:8,w:5,dr:1,l:2,gf:16,ga:8,pt:16,co:5.83,so:5.00,sc:"V. Gyokeres",gl:5,sp:"V. Gyokeres",sg:2.63},
{t:"Man City",a:1.96,d:1.14,p:2.28,gp:8,w:5,dr:1,l:2,gf:18,ga:10,pt:16,co:5.48,so:4.83,sc:"E. Haaland",gl:5,sp:"E. Haaland",sg:3.00},
{t:"Liverpool",a:1.96,d:1.17,p:2.24,gp:8,w:6,dr:0,l:2,gf:18,ga:12,pt:18,co:5.48,so:4.83,sc:"V. van Dijk",gl:3,sp:"C. Gakpo",sg:2.00},
{t:"Real Madrid",a:1.96,d:1.38,p:2.04,gp:8,w:5,dr:0,l:3,gf:18,ga:11,pt:15,co:5.48,so:4.83,sc:"K. Mbappe",gl:13,sp:"K. Mbappe",sg:3.88},
{t:"PSG",a:1.91,d:1.32,p:2.04,gp:8,w:4,dr:2,l:2,gf:17,ga:13,pt:14,co:5.34,so:4.67,sc:"Vitinha",gl:4,sp:"O. Dembele",sg:2.50},
{t:"Newcastle",a:1.64,d:1.08,p:2.01,gp:8,w:4,dr:2,l:2,gf:14,ga:9,pt:14,co:4.93,so:4.25,sc:"A. Gordon",gl:3,sp:"B. Guimaraes",sg:1.75},
{t:"Atletico Madrid",a:2.07,d:1.50,p:2.02,gp:10,w:6,dr:1,l:3,gf:24,ga:19,pt:19,co:5.63,so:5.06,sc:"A. Sorloth",gl:5,sp:"J. Alvarez",sg:2.30},
{t:"Atalanta",a:1.75,d:1.26,p:1.93,gp:10,w:5,dr:1,l:4,gf:17,ga:13,pt:16,co:5.17,so:4.50,sc:"C. De Ketelaere",gl:4,sp:"A. Lookman",sg:2.00},
{t:"Leverkusen",a:1.42,d:1.50,p:1.37,gp:8,w:3,dr:3,l:2,gf:11,ga:14,pt:12,co:4.85,so:3.88,sc:"P. Schick",gl:3,sp:"F. Wirtz",sg:1.75},
{t:"Galatasaray",a:1.64,d:1.50,p:1.59,gp:10,w:4,dr:1,l:5,gf:15,ga:16,pt:13,co:5.27,so:4.42,sc:"V. Osimhen",gl:4,sp:"V. Osimhen",sg:2.25},
{t:"Bodo/Glimt",a:1.53,d:1.39,p:1.59,gp:10,w:4,dr:3,l:3,gf:14,ga:14,pt:15,co:5.06,so:4.17,sc:"K. Zinckernagel",gl:3,sp:"K. Zinckernagel",sg:1.50},
]},
"Europa League":{f:"\uD83E\uDD47",c:"Europe",n:16,tg:310,tm:120,apm:2.58,hw:46,dw:24,aw:30,ha:1.16,fx:[
{h:"Midtjylland",aw:"Nott'm Forest",dt:"Thu 19 Mar"},{h:"Freiburg",aw:"Genk",dt:"Thu 19 Mar"},
{h:"Lyon",aw:"Celta Vigo",dt:"Thu 19 Mar"},{h:"Aston Villa",aw:"Lille",dt:"Thu 19 Mar"},
{h:"Porto",aw:"Stuttgart",dt:"Thu 19 Mar"},{h:"Real Betis",aw:"Panathinaikos",dt:"Thu 19 Mar"},
{h:"Roma",aw:"Bologna",dt:"Thu 19 Mar"},{h:"Braga",aw:"Ferencvaros",dt:"Wed 18 Mar"},
],r:[
{t:"Lyon",a:1.77,d:1.09,p:1.97,gp:8,w:6,dr:1,l:1,gf:17,ga:7,pt:19,co:5.00,so:4.20,ha:1.18,sc:"A. Lacazette",gl:5,sp:"R. Cherki",sg:2.10},
{t:"Porto",a:1.56,d:1.13,p:1.72,gp:8,w:5,dr:1,l:2,gf:14,ga:8,pt:16,co:4.80,so:3.80,ha:1.17,sc:"S. Galeno",gl:4,sp:"Pepe",sg:1.88},
{t:"Real Betis",a:1.46,d:1.04,p:1.71,gp:8,w:5,dr:1,l:2,gf:13,ga:7,pt:16,co:4.60,so:3.60,ha:1.18,sc:"A. Zaroury",gl:4,sp:"G. Rodriguez",sg:1.72},
{t:"Aston Villa",a:1.58,d:1.21,p:1.66,gp:8,w:5,dr:1,l:2,gf:14,ga:9,pt:16,co:4.80,so:3.90,ha:1.17,sc:"J. McGinn",gl:3,sp:"O. Watkins",sg:1.96},
{t:"Midtjylland",a:1.48,d:1.12,p:1.65,gp:8,w:5,dr:1,l:2,gf:13,ga:8,pt:16,co:4.70,so:3.70,ha:1.17,sc:"V. Jensen",gl:4,sp:"E. Sisto",sg:1.64},
{t:"Nott'm Forest",a:1.33,d:1.02,p:1.61,gp:10,w:5,dr:1,l:4,gf:14,ga:9,pt:16,co:4.40,so:3.40,ha:1.16,sc:"I. Jesus",gl:5,sp:"C. Hudson-Odoi",sg:1.80},
{t:"Roma",a:1.41,d:1.11,p:1.59,gp:8,w:4,dr:2,l:2,gf:12,ga:8,pt:14,co:4.50,so:3.50,ha:1.16,sc:"P. Dybala",gl:4,sp:"P. Dybala",sg:1.75},
{t:"Stuttgart",a:1.69,d:1.40,p:1.58,gp:10,w:5,dr:0,l:5,gf:18,ga:14,pt:15,co:4.90,so:4.10,ha:1.16,sc:"D. Undav",gl:5,sp:"D. Undav",sg:2.20},
{t:"Ferencvaros",a:1.54,d:1.26,p:1.57,gp:10,w:5,dr:2,l:3,gf:16,ga:12,pt:17,co:4.70,so:3.80,ha:1.17,sc:"B. Varga",gl:4,sp:"B. Varga",sg:1.68},
{t:"Braga",a:1.36,d:1.18,p:1.47,gp:8,w:5,dr:0,l:3,gf:12,ga:10,pt:15,co:4.40,so:3.40,ha:1.17,sc:"R. Horta",gl:3,sp:"R. Horta",sg:1.56},
{t:"Freiburg",a:1.28,d:1.10,p:1.47,gp:8,w:5,dr:0,l:3,gf:11,ga:8,pt:15,co:4.30,so:3.30,ha:1.17,sc:"M. Gregoritsch",gl:3,sp:"V. Grifo",sg:1.52},
{t:"Genk",a:1.54,d:1.40,p:1.43,gp:10,w:5,dr:1,l:4,gf:16,ga:14,pt:16,co:4.70,so:3.80,ha:1.16,sc:"T. Arokodare",gl:4,sp:"T. Arokodare",sg:1.72},
{t:"Bologna",a:1.36,d:1.25,p:1.40,gp:10,w:4,dr:3,l:3,gf:14,ga:12,pt:15,co:4.40,so:3.40,ha:1.16,sc:"S. Castro",gl:4,sp:"R. Orsolini",sg:1.60},
{t:"Celta Vigo",a:1.31,d:1.28,p:1.32,gp:10,w:4,dr:1,l:5,gf:13,ga:13,pt:13,co:4.30,so:3.30,ha:1.16,sc:"I. Aspas",gl:3,sp:"I. Aspas",sg:1.56},
{t:"Lille",a:1.13,d:1.21,p:1.21,gp:10,w:4,dr:1,l:5,gf:10,ga:11,pt:13,co:4.00,so:2.90,ha:1.16,sc:"H. Igamane",gl:4,sp:"H. Igamane",sg:1.48},
{t:"Panathinaikos",a:1.25,d:1.14,p:1.40,gp:10,w:3,dr:4,l:3,gf:12,ga:10,pt:13,co:4.30,so:3.20,ha:1.16,sc:"K. Swiderski",gl:4,sp:"A. Zaroury",sg:1.60},
]},
"Conference League":{f:"\uD83C\uDFC5",c:"Europe",n:16,tg:220,tm:96,apm:2.29,hw:48,dw:26,aw:26,ha:1.18,fx:[
{h:"AEK Larnaca",aw:"Crystal Palace",dt:"Thu 19 Mar"},{h:"Mainz",aw:"Sigma Olomouc",dt:"Thu 19 Mar"},
{h:"Rakow",aw:"Fiorentina",dt:"Thu 19 Mar"},{h:"Rayo Vallecano",aw:"Samsunspor",dt:"Thu 19 Mar"},
{h:"Shakhtar Donetsk",aw:"Lech Poznan",dt:"Thu 19 Mar"},{h:"Sparta Prague",aw:"AZ Alkmaar",dt:"Thu 19 Mar"},
{h:"Strasbourg",aw:"Rijeka",dt:"Thu 19 Mar"},{h:"AEK Athens",aw:"Celje",dt:"Thu 19 Mar"},
],r:[
{t:"Shakhtar Donetsk",a:1.77,d:1.08,p:1.84,gp:6,w:5,dr:0,l:1,gf:14,ga:5,pt:15,co:4.90,so:3.80,ha:1.20,sc:"K. Mudryk",gl:4,sp:"K. Mudryk",sg:1.83},
{t:"Fiorentina",a:1.39,d:0.92,p:1.61,gp:6,w:4,dr:1,l:1,gf:10,ga:4,pt:13,co:4.40,so:3.10,ha:1.19,sc:"M. Kean",gl:3,sp:"A. Gudmundsson",sg:1.50},
{t:"AZ Alkmaar",a:1.53,d:1.13,p:1.54,gp:6,w:4,dr:1,l:1,gf:11,ga:6,pt:13,co:4.60,so:3.40,ha:1.19,sc:"T. Parrott",gl:3,sp:"S. Beukema",sg:1.44},
{t:"Rayo Vallecano",a:1.43,d:1.11,p:1.47,gp:6,w:4,dr:0,l:2,gf:10,ga:6,pt:12,co:4.50,so:3.20,ha:1.19,sc:"S. Camello",gl:3,sp:"I. Palazon",sg:1.40},
{t:"AEK Athens",a:1.39,d:1.04,p:1.50,gp:6,w:3,dr:2,l:1,gf:9,ga:5,pt:11,co:4.40,so:3.10,ha:1.19,sc:"R. Mancini",gl:3,sp:"D. Livaja",sg:1.44},
{t:"Crystal Palace",a:1.24,d:0.92,p:1.47,gp:6,w:3,dr:2,l:1,gf:8,ga:4,pt:11,co:4.20,so:2.90,ha:1.18,sc:"J-P. Mateta",gl:3,sp:"E. Eze",sg:1.52},
{t:"Strasbourg",a:1.39,d:1.15,p:1.39,gp:6,w:3,dr:1,l:2,gf:9,ga:7,pt:10,co:4.40,so:3.10,ha:1.18,sc:"J. Panichelli",gl:4,sp:"J. Panichelli",sg:1.56},
{t:"Mainz",a:1.17,d:1.00,p:1.31,gp:6,w:3,dr:1,l:2,gf:7,ga:5,pt:10,co:4.10,so:2.70,ha:1.18,sc:"N. Amiri",gl:3,sp:"N. Amiri",sg:1.44},
{t:"Lech Poznan",a:1.15,d:1.16,p:1.14,gp:8,w:3,dr:2,l:3,gf:9,ga:10,pt:11,co:4.00,so:2.70,ha:1.17,sc:"M. Ishak",gl:3,sp:"F. Marchwinski",sg:1.28},
{t:"Sparta Prague",a:1.06,d:1.11,p:1.10,gp:8,w:3,dr:1,l:4,gf:8,ga:9,pt:10,co:3.90,so:2.50,ha:1.17,sc:"V. Krejci",gl:2,sp:"L. Haraslin",sg:1.20},
{t:"Rijeka",a:0.96,d:1.05,p:1.06,gp:8,w:3,dr:1,l:4,gf:7,ga:8,pt:10,co:3.80,so:2.30,ha:1.16,sc:"A. Selahi",gl:2,sp:"A. Selahi",sg:1.12},
{t:"Samsunspor",a:1.06,d:1.28,p:0.93,gp:8,w:3,dr:1,l:4,gf:8,ga:11,pt:10,co:3.90,so:2.50,ha:1.17,sc:"C. Tosun",gl:3,sp:"C. Tosun",sg:1.32},
{t:"AEK Larnaca",a:0.86,d:1.05,p:0.96,gp:8,w:2,dr:3,l:3,gf:6,ga:8,pt:9,co:3.60,so:2.10,ha:1.16,sc:"I. Trickovski",gl:2,sp:"I. Trickovski",sg:1.04},
{t:"Rakow",a:0.96,d:1.22,p:0.89,gp:8,w:2,dr:2,l:4,gf:7,ga:10,pt:8,co:3.80,so:2.30,ha:1.16,sc:"I. Lopez",gl:2,sp:"I. Lopez",sg:1.08},
{t:"Sigma Olomouc",a:0.82,d:1.00,p:0.97,gp:8,w:1,dr:4,l:3,gf:5,ga:7,pt:7,co:3.50,so:2.00,ha:1.16,sc:"P. Zifcak",gl:2,sp:"P. Zifcak",sg:0.96},
{t:"Celje",a:0.68,d:1.22,p:0.61,gp:8,w:1,dr:3,l:4,gf:4,ga:10,pt:6,co:3.30,so:1.70,ha:1.15,sc:"D. Vizinger",gl:1,sp:"D. Vizinger",sg:0.80},
]},
"Championship":{f:"\u{1F3F4}\u{E0067}\u{E0062}\u{E0065}\u{E006E}\u{E0067}\u{E007F}",c:"England",n:24,tg:1204,tm:467,apm:2.58,hw:42,dw:25,aw:32,ha:1.18,r:[
{t:"Coventry",a:1.61,d:0.80,p:2.03,gp:39,w:24,dr:8,l:2,gf:81,ga:40,pt:80,co:5.41,so:5.74,ha:1.06,sc:"TBD",gl:0,sp:"TBD",sg:0},
{t:"Middlesbrough",a:1.17,d:0.74,p:1.59,gp:39,w:20,dr:11,l:3,gf:59,ga:37,pt:71,co:6.46,so:4.69,ha:1.05,sc:"TBD",gl:0,sp:"TBD",sg:0},
{t:"Ipswich",a:1.37,d:0.80,p:1.72,gp:38,w:19,dr:12,l:1,gf:67,ga:39,pt:69,co:5.76,so:5.08,ha:1.05,sc:"TBD",gl:0,sp:"TBD",sg:0},
{t:"Millwall",a:1.05,d:0.88,p:1.20,gp:39,w:20,dr:9,l:6,gf:53,ga:44,pt:69,co:5.56,so:4.13,ha:1.05,sc:"TBD",gl:0,sp:"TBD",sg:0},
{t:"Hull",a:1.23,d:1.13,p:1.09,gp:39,w:20,dr:6,l:7,gf:62,ga:57,pt:66,co:4.49,so:4.13,ha:1.05,sc:"TBD",gl:0,sp:"TBD",sg:0},
{t:"Southampton",a:1.25,d:0.95,p:1.31,gp:39,w:17,dr:12,l:3,gf:63,ga:48,pt:63,co:5.62,so:5.26,ha:1.05,sc:"TBD",gl:0,sp:"TBD",sg:0},
{t:"Wrexham",a:1.19,d:1.01,p:1.18,gp:39,w:17,dr:12,l:5,gf:60,ga:51,pt:63,co:4.54,so:3.85,ha:1.05,sc:"TBD",gl:0,sp:"TBD",sg:0},
{t:"Derby",a:1.11,d:0.95,p:1.17,gp:39,w:17,dr:9,l:6,gf:56,ga:48,pt:60,co:4.56,so:3.49,ha:1.05,sc:"TBD",gl:0,sp:"TBD",sg:0},
{t:"Watford",a:0.99,d:0.91,p:1.09,gp:39,w:14,dr:14,l:4,gf:50,ga:46,pt:56,co:4.85,so:4.49,ha:1.07,sc:"TBD",gl:0,sp:"TBD",sg:0},
{t:"Norwich",a:1.03,d:0.91,p:1.13,gp:39,w:16,dr:6,l:10,gf:52,ga:46,pt:54,co:5.10,so:4.36,ha:1.05,sc:"TBD",gl:0,sp:"TBD",sg:0},
{t:"Birmingham",a:0.95,d:0.97,p:0.98,gp:39,w:14,dr:11,l:2,gf:48,ga:49,pt:53,co:5.69,so:3.90,ha:1.06,sc:"TBD",gl:0,sp:"TBD",sg:0},
{t:"QPR",a:1.09,d:1.21,p:0.90,gp:39,w:15,dr:8,l:8,gf:55,ga:61,pt:53,co:4.74,so:3.85,ha:1.05,sc:"TBD",gl:0,sp:"TBD",sg:0},
{t:"Swansea",a:0.88,d:0.97,p:0.90,gp:39,w:15,dr:7,l:5,gf:44,ga:49,pt:52,co:4.69,so:3.72,ha:1.06,sc:"TBD",gl:0,sp:"TBD",sg:0},
{t:"Preston",a:0.90,d:0.97,p:0.92,gp:39,w:13,dr:13,l:6,gf:45,ga:49,pt:52,co:4.38,so:3.51,ha:1.05,sc:"TBD",gl:0,sp:"TBD",sg:0},
{t:"Stoke",a:0.91,d:0.86,p:1.07,gp:39,w:14,dr:9,l:6,gf:46,ga:43,pt:51,co:5.67,so:4.00,ha:1.05,sc:"TBD",gl:0,sp:"TBD",sg:0},
{t:"Bristol City",a:0.97,d:0.99,p:0.98,gp:39,w:14,dr:9,l:9,gf:49,ga:50,pt:51,co:5.18,so:3.97,ha:1.05,sc:"TBD",gl:0,sp:"TBD",sg:0},
{t:"Sheffield United",a:1.07,d:1.07,p:1.00,gp:39,w:15,dr:5,l:8,gf:54,ga:54,pt:50,co:6.72,so:4.05,ha:1.05,sc:"TBD",gl:0,sp:"TBD",sg:0},
{t:"Charlton",a:0.72,d:0.91,p:0.78,gp:39,w:12,dr:12,l:7,gf:36,ga:46,pt:48,co:4.13,so:3.38,ha:1.06,sc:"TBD",gl:0,sp:"TBD",sg:0},
{t:"Leicester",a:1.01,d:1.19,p:0.85,gp:39,w:11,dr:12,l:8,gf:51,ga:60,pt:45,co:4.77,so:3.69,ha:1.05,sc:"TBD",gl:0,sp:"TBD",sg:0},
{t:"West Brom",a:0.80,d:1.07,p:0.74,gp:39,w:11,dr:10,l:5,gf:40,ga:54,pt:43,co:5.41,so:4.05,ha:1.05,sc:"TBD",gl:0,sp:"TBD",sg:0},
{t:"Blackburn",a:0.72,d:0.97,p:0.73,gp:39,w:11,dr:10,l:9,gf:36,ga:49,pt:43,co:5.36,so:3.23,ha:1.05,sc:"TBD",gl:0,sp:"TBD",sg:0},
{t:"Portsmouth",a:0.76,d:1.10,p:0.69,gp:38,w:10,dr:10,l:9,gf:37,ga:54,pt:40,co:6.11,so:3.95,ha:1.05,sc:"TBD",gl:0,sp:"TBD",sg:0},
{t:"Oxford",a:0.72,d:1.01,p:0.71,gp:39,w:9,dr:12,l:7,gf:36,ga:51,pt:39,co:3.85,so:3.28,ha:1.05,sc:"TBD",gl:0,sp:"TBD",sg:0},
{t:"Sheffield Weds",a:0.48,d:1.57,p:0.30,gp:39,w:1,dr:9,l:15,gf:24,ga:79,pt:12,co:4.56,so:2.56,ha:1.05,sc:"TBD",gl:0,sp:"TBD",sg:0},
]},
"League One":{f:"\u{1F3F4}\u{E0067}\u{E0062}\u{E0065}\u{E006E}\u{E0067}\u{E007F}",c:"England",n:24,tg:1204,tm:460,apm:2.62,hw:48,dw:24,aw:28,ha:1.18,r:[
{t:"Lincoln",a:1.45,d:0.67,p:2.18,gp:39,w:25,dr:9,l:1,gf:74,ga:34,pt:84,co:4.26,so:4.64,ha:1.05,sc:"TBD",gl:0,sp:"TBD",sg:0},
{t:"Cardiff",a:1.43,d:0.80,p:1.78,gp:39,w:23,dr:8,l:4,gf:73,ga:41,pt:77,co:5.90,so:5.18,ha:1.06,sc:"TBD",gl:0,sp:"TBD",sg:0},
{t:"Bolton",a:1.08,d:0.76,p:1.41,gp:39,w:17,dr:15,l:1,gf:55,ga:39,pt:66,co:6.49,so:5.08,ha:1.1,sc:"TBD",gl:0,sp:"TBD",sg:0},
{t:"Bradford",a:0.96,d:0.86,p:1.11,gp:39,w:19,dr:8,l:2,gf:49,ga:44,pt:65,co:5.59,so:4.00,ha:1.12,sc:"TBD",gl:0,sp:"TBD",sg:0},
{t:"Stevenage",a:0.82,d:0.76,p:1.08,gp:38,w:17,dr:9,l:2,gf:41,ga:38,pt:60,co:4.68,so:3.58,ha:1.07,sc:"TBD",gl:0,sp:"TBD",sg:0},
{t:"Stockport",a:1.05,d:0.99,p:1.06,gp:37,w:17,dr:9,l:4,gf:51,ga:48,pt:60,co:4.97,so:4.30,ha:1.05,sc:"TBD",gl:0,sp:"TBD",sg:0},
{t:"Plymouth",a:1.18,d:1.06,p:1.11,gp:39,w:18,dr:5,l:8,gf:60,ga:54,pt:59,co:5.33,so:4.31,ha:1.05,sc:"TBD",gl:0,sp:"TBD",sg:0},
{t:"Reading",a:1.12,d:1.00,p:1.12,gp:39,w:15,dr:13,l:3,gf:57,ga:51,pt:58,co:3.97,so:3.90,ha:1.05,sc:"TBD",gl:0,sp:"TBD",sg:0},
{t:"Huddersfield",a:1.16,d:1.00,p:1.16,gp:39,w:16,dr:9,l:2,gf:59,ga:51,pt:57,co:6.10,so:4.33,ha:1.08,sc:"TBD",gl:0,sp:"TBD",sg:0},
{t:"Wycombe",a:1.08,d:0.84,p:1.28,gp:39,w:15,dr:11,l:5,gf:55,ga:43,pt:56,co:4.97,so:4.49,ha:1.1,sc:"TBD",gl:0,sp:"TBD",sg:0},
{t:"Luton",a:1.02,d:0.96,p:1.06,gp:39,w:15,dr:10,l:4,gf:52,ga:49,pt:55,co:5.97,so:3.72,ha:1.06,sc:"TBD",gl:0,sp:"TBD",sg:0},
{t:"AFC Wimbledon",a:0.99,d:1.11,p:0.89,gp:38,w:14,dr:8,l:7,gf:49,ga:55,pt:50,co:4.50,so:3.26,ha:1.05,sc:"TBD",gl:0,sp:"TBD",sg:0},
{t:"Peterboro",a:1.15,d:1.05,p:1.10,gp:38,w:15,dr:5,l:7,gf:57,ga:52,pt:50,co:4.18,so:4.24,ha:1.05,sc:"TBD",gl:0,sp:"TBD",sg:0},
{t:"Barnsley",a:1.22,d:1.24,p:0.98,gp:37,w:13,dr:11,l:6,gf:59,ga:60,pt:50,co:5.16,so:3.89,ha:1.05,sc:"TBD",gl:0,sp:"TBD",sg:0},
{t:"Mansfield",a:0.97,d:0.85,p:1.15,gp:37,w:12,dr:13,l:6,gf:47,ga:41,pt:49,co:4.62,so:3.51,ha:1.05,sc:"TBD",gl:0,sp:"TBD",sg:0},
{t:"Leyton Orient",a:1.11,d:1.25,p:0.89,gp:38,w:14,dr:6,l:6,gf:55,ga:62,pt:48,co:4.71,so:3.84,ha:1.05,sc:"TBD",gl:0,sp:"TBD",sg:0},
{t:"Doncaster",a:0.82,d:1.19,p:0.69,gp:38,w:13,dr:8,l:6,gf:41,ga:59,pt:47,co:4.53,so:3.53,ha:1.05,sc:"TBD",gl:0,sp:"TBD",sg:0},
{t:"Burton",a:0.86,d:1.06,p:0.81,gp:39,w:12,dr:10,l:9,gf:44,ga:54,pt:46,co:5.28,so:3.49,ha:1.05,sc:"TBD",gl:0,sp:"TBD",sg:0},
{t:"Wigan",a:0.82,d:1.03,p:0.80,gp:38,w:11,dr:12,l:7,gf:41,ga:51,pt:45,co:5.05,so:3.53,ha:1.09,sc:"TBD",gl:0,sp:"TBD",sg:0},
{t:"Blackpool",a:0.90,d:1.23,p:0.73,gp:39,w:11,dr:9,l:6,gf:46,ga:63,pt:42,co:3.92,so:3.13,ha:1.07,sc:"TBD",gl:0,sp:"TBD",sg:0},
{t:"Exeter",a:0.82,d:1.02,p:0.81,gp:39,w:11,dr:9,l:7,gf:42,ga:52,pt:42,co:4.67,so:3.31,ha:1.05,sc:"TBD",gl:0,sp:"TBD",sg:0},
{t:"Rotherham",a:0.70,d:1.17,p:0.60,gp:38,w:9,dr:9,l:6,gf:35,ga:58,pt:36,co:4.76,so:3.18,ha:1.05,sc:"TBD",gl:0,sp:"TBD",sg:0},
{t:"Northampton",a:0.65,d:1.10,p:0.59,gp:39,w:9,dr:8,l:9,gf:33,ga:56,pt:35,co:4.97,so:2.82,ha:1.05,sc:"TBD",gl:0,sp:"TBD",sg:0},
{t:"Port Vale",a:0.62,d:1.04,p:0.59,gp:36,w:7,dr:10,l:9,gf:29,ga:49,pt:31,co:5.06,so:3.17,ha:1.05,sc:"TBD",gl:0,sp:"TBD",sg:0},
]},
"League Two":{f:"\u{1F3F4}\u{E0067}\u{E0062}\u{E0065}\u{E006E}\u{E0067}\u{E007F}",c:"England",n:24,tg:1180,tm:463,apm:2.55,hw:41,dw:25,aw:34,ha:1.18,r:[
{t:"Bromley",a:1.25,d:0.72,p:1.72,gp:39,w:22,dr:13,l:0,gf:62,ga:36,pt:79,co:5.21,so:4.38,ha:1.05,sc:"TBD",gl:0,sp:"TBD",sg:0},
{t:"Milton Keynes Dons",a:1.53,d:0.80,p:1.90,gp:39,w:21,dr:11,l:4,gf:76,ga:40,pt:74,co:4.56,so:4.62,ha:1.05,sc:"TBD",gl:0,sp:"TBD",sg:0},
{t:"Cambridge",a:1.16,d:0.58,p:2.00,gp:38,w:20,dr:12,l:1,gf:56,ga:28,pt:72,co:5.66,so:3.63,ha:1.08,sc:"TBD",gl:0,sp:"TBD",sg:0},
{t:"Notts County",a:1.34,d:0.81,p:1.67,gp:38,w:21,dr:7,l:5,gf:65,ga:39,pt:70,co:5.03,so:4.45,ha:1.05,sc:"TBD",gl:0,sp:"TBD",sg:0},
{t:"Swindon",a:1.27,d:0.91,p:1.40,gp:39,w:21,dr:6,l:5,gf:63,ga:45,pt:69,co:5.41,so:4.79,ha:1.05,sc:"TBD",gl:0,sp:"TBD",sg:0},
{t:"Salford",a:1.09,d:0.97,p:1.12,gp:39,w:21,dr:4,l:5,gf:54,ga:48,pt:67,co:5.67,so:4.56,ha:1.05,sc:"TBD",gl:0,sp:"TBD",sg:0},
{t:"Chesterfield",a:1.23,d:1.05,p:1.17,gp:39,w:16,dr:14,l:4,gf:61,ga:52,pt:62,co:5.38,so:4.05,ha:1.05,sc:"TBD",gl:0,sp:"TBD",sg:0},
{t:"Grimsby",a:1.16,d:0.83,p:1.40,gp:38,w:17,dr:11,l:5,gf:56,ga:40,pt:62,co:6.21,so:4.82,ha:1.05,sc:"TBD",gl:0,sp:"TBD",sg:0},
{t:"Crewe",a:1.17,d:0.95,p:1.23,gp:39,w:17,dr:9,l:5,gf:58,ga:47,pt:60,co:4.90,so:3.85,ha:1.05,sc:"TBD",gl:0,sp:"TBD",sg:0},
{t:"Walsall",a:0.97,d:0.82,p:1.17,gp:39,w:17,dr:9,l:8,gf:48,ga:41,pt:60,co:4.41,so:3.69,ha:1.05,sc:"TBD",gl:0,sp:"TBD",sg:0},
{t:"Oldham",a:0.93,d:0.66,p:1.42,gp:37,w:15,dr:13,l:4,gf:44,ga:31,pt:58,co:5.24,so:4.65,ha:1.05,sc:"TBD",gl:0,sp:"TBD",sg:0},
{t:"Barnet",a:0.99,d:0.87,p:1.14,gp:39,w:15,dr:12,l:7,gf:49,ga:43,pt:57,co:6.87,so:4.54,ha:1.05,sc:"TBD",gl:0,sp:"TBD",sg:0},
{t:"Fleetwood Town",a:0.97,d:0.93,p:1.04,gp:39,w:14,dr:12,l:5,gf:48,ga:46,pt:54,co:4.62,so:4.15,ha:1.05,sc:"TBD",gl:0,sp:"TBD",sg:0},
{t:"Colchester",a:1.03,d:0.85,p:1.22,gp:38,w:14,dr:11,l:5,gf:50,ga:41,pt:53,co:4.26,so:3.97,ha:1.05,sc:"TBD",gl:0,sp:"TBD",sg:0},
{t:"Accrington",a:0.78,d:0.87,p:0.90,gp:38,w:13,dr:9,l:8,gf:38,ga:42,pt:48,co:4.29,so:4.05,ha:1.05,sc:"TBD",gl:0,sp:"TBD",sg:0},
{t:"Gillingham",a:0.91,d:1.16,p:0.79,gp:38,w:11,dr:12,l:7,gf:44,ga:56,pt:45,co:5.21,so:4.21,ha:1.05,sc:"TBD",gl:0,sp:"TBD",sg:0},
{t:"Bristol Rvs",a:0.80,d:1.21,p:0.67,gp:39,w:13,dr:4,l:10,gf:40,ga:60,pt:43,co:4.85,so:3.15,ha:1.05,sc:"TBD",gl:0,sp:"TBD",sg:0},
{t:"Cheltenham",a:0.89,d:1.34,p:0.66,gp:38,w:11,dr:9,l:8,gf:43,ga:65,pt:42,co:4.05,so:3.11,ha:1.05,sc:"TBD",gl:0,sp:"TBD",sg:0},
{t:"Shrewsbury",a:0.74,d:1.27,p:0.59,gp:39,w:11,dr:8,l:8,gf:37,ga:63,pt:41,co:4.03,so:3.13,ha:1.05,sc:"TBD",gl:0,sp:"TBD",sg:0},
{t:"Tranmere",a:0.97,d:1.39,p:0.70,gp:39,w:9,dr:9,l:11,gf:48,ga:69,pt:36,co:4.05,so:3.69,ha:1.05,sc:"TBD",gl:0,sp:"TBD",sg:0},
{t:"Crawley Town",a:0.72,d:1.21,p:0.60,gp:39,w:6,dr:13,l:7,gf:36,ga:60,pt:31,co:5.92,so:4.21,ha:1.05,sc:"TBD",gl:0,sp:"TBD",sg:0},
{t:"Newport County",a:0.78,d:1.35,p:0.58,gp:39,w:8,dr:7,l:12,gf:39,ga:67,pt:31,co:3.54,so:3.31,ha:1.05,sc:"TBD",gl:0,sp:"TBD",sg:0},
{t:"Harrogate",a:0.58,d:1.17,p:0.50,gp:39,w:7,dr:9,l:13,gf:29,ga:58,pt:30,co:4.38,so:3.36,ha:1.05,sc:"TBD",gl:0,sp:"TBD",sg:0},
{t:"Barrow",a:0.74,d:1.30,p:0.57,gp:38,w:7,dr:8,l:11,gf:36,ga:63,pt:29,co:4.34,so:3.26,ha:1.05,sc:"TBD",gl:0,sp:"TBD",sg:0},
]},
"International":{f:"\uD83C\uDDFA\uD83C\uDDF3",c:"World",n:48,tg:480,tm:200,apm:2.40,hw:46,dw:26,aw:28,ha:1.18,fx:[{h:"Italy",aw:"N. Ireland",dt:"Thu 26 Mar"},{h:"Wales",aw:"Bosnia",dt:"Thu 26 Mar"},{h:"Ukraine",aw:"Sweden",dt:"Thu 26 Mar"},{h:"Poland",aw:"Albania",dt:"Thu 26 Mar"},{h:"Turkey",aw:"Romania",dt:"Thu 26 Mar"},{h:"Slovakia",aw:"Kosovo",dt:"Thu 26 Mar"},{h:"Denmark",aw:"N. Macedonia",dt:"Thu 26 Mar"},{h:"Czech Republic",aw:"Ireland",dt:"Thu 26 Mar"}],r:[
{t:"Spain",a:2.14,d:0.71,p:2.63,gp:12,w:10,dr:1,l:1,gf:30,ga:6,pt:31,co:6.12,so:5.71,ha:1.18,sc:"TBD",gl:0,sp:"TBD",sg:0},
{t:"France",a:1.91,d:0.94,p:2.17,gp:12,w:9,dr:1,l:2,gf:26,ga:10,pt:28,co:5.85,so:5.37,ha:1.18,sc:"TBD",gl:0,sp:"TBD",sg:0},
{t:"Argentina",a:1.78,d:0.82,p:2.16,gp:12,w:9,dr:2,l:1,gf:24,ga:8,pt:29,co:5.69,so:5.17,ha:1.18,sc:"TBD",gl:0,sp:"TBD",sg:0},
{t:"England",a:1.64,d:0.76,p:2.08,gp:12,w:8,dr:3,l:1,gf:22,ga:7,pt:27,co:5.52,so:4.96,ha:1.18,sc:"TBD",gl:0,sp:"TBD",sg:0},
{t:"Portugal",a:1.71,d:0.88,p:2.03,gp:12,w:8,dr:2,l:2,gf:23,ga:9,pt:26,co:5.61,so:5.07,ha:1.18,sc:"TBD",gl:0,sp:"TBD",sg:0},
{t:"Brazil",a:1.85,d:1.07,p:1.98,gp:12,w:8,dr:2,l:2,gf:25,ga:12,pt:26,co:5.77,so:5.28,ha:1.18,sc:"TBD",gl:0,sp:"TBD",sg:0},
{t:"Netherlands",a:1.66,d:0.94,p:1.92,gp:12,w:8,dr:2,l:2,gf:22,ga:10,pt:26,co:5.54,so:4.99,ha:1.18,sc:"TBD",gl:0,sp:"TBD",sg:0},
{t:"Morocco",a:1.40,d:0.70,p:1.91,gp:12,w:8,dr:2,l:2,gf:18,ga:6,pt:26,co:5.23,so:4.61,ha:1.18,sc:"TBD",gl:0,sp:"TBD",sg:0},
{t:"Germany",a:1.78,d:1.07,p:1.90,gp:12,w:7,dr:3,l:2,gf:24,ga:12,pt:24,co:5.68,so:5.17,ha:1.18,sc:"TBD",gl:0,sp:"TBD",sg:0},
{t:"Belgium",a:1.53,d:0.94,p:1.79,gp:12,w:7,dr:3,l:2,gf:20,ga:10,pt:24,co:5.38,so:4.79,ha:1.18,sc:"TBD",gl:0,sp:"TBD",sg:0},
{t:"Italy",a:1.53,d:0.94,p:1.79,gp:12,w:7,dr:2,l:3,gf:20,ga:10,pt:23,co:5.38,so:4.79,ha:1.18,sc:"TBD",gl:0,sp:"TBD",sg:0},
{t:"Japan",a:1.67,d:1.19,p:1.68,gp:12,w:7,dr:1,l:4,gf:22,ga:14,pt:22,co:5.55,so:5.0,ha:1.18,sc:"TBD",gl:0,sp:"TBD",sg:0},
{t:"Croatia",a:1.48,d:1.00,p:1.68,gp:12,w:7,dr:2,l:3,gf:19,ga:11,pt:23,co:5.32,so:4.71,ha:1.18,sc:"TBD",gl:0,sp:"TBD",sg:0},
{t:"Senegal",a:1.28,d:0.82,p:1.67,gp:12,w:7,dr:2,l:3,gf:16,ga:8,pt:23,co:5.09,so:4.43,ha:1.18,sc:"TBD",gl:0,sp:"TBD",sg:0},
{t:"Colombia",a:1.40,d:0.95,p:1.65,gp:12,w:6,dr:4,l:2,gf:18,ga:10,pt:22,co:5.23,so:4.6,ha:1.18,sc:"TBD",gl:0,sp:"TBD",sg:0},
{t:"USA",a:1.55,d:1.18,p:1.57,gp:12,w:7,dr:1,l:4,gf:20,ga:14,pt:22,co:5.41,so:4.83,ha:1.18,sc:"TBD",gl:0,sp:"TBD",sg:0},
{t:"Uruguay",a:1.41,d:1.06,p:1.54,gp:12,w:6,dr:3,l:3,gf:18,ga:12,pt:21,co:5.24,so:4.61,ha:1.18,sc:"TBD",gl:0,sp:"TBD",sg:0},
{t:"Denmark",a:1.41,d:1.06,p:1.54,gp:12,w:6,dr:3,l:3,gf:18,ga:12,pt:21,co:5.24,so:4.61,ha:1.18,sc:"TBD",gl:0,sp:"TBD",sg:0},
{t:"Australia",a:1.41,d:1.06,p:1.54,gp:12,w:6,dr:2,l:4,gf:18,ga:12,pt:20,co:5.24,so:4.61,ha:1.18,sc:"TBD",gl:0,sp:"TBD",sg:0},
{t:"Switzerland",a:1.28,d:0.94,p:1.54,gp:12,w:6,dr:3,l:3,gf:16,ga:10,pt:21,co:5.09,so:4.42,ha:1.18,sc:"TBD",gl:0,sp:"TBD",sg:0},
{t:"Iran",a:1.28,d:0.94,p:1.54,gp:12,w:6,dr:2,l:4,gf:16,ga:10,pt:20,co:5.09,so:4.42,ha:1.18,sc:"TBD",gl:0,sp:"TBD",sg:0},
{t:"Mexico",a:1.35,d:1.06,p:1.49,gp:12,w:6,dr:3,l:3,gf:17,ga:12,pt:21,co:5.17,so:4.53,ha:1.18,sc:"TBD",gl:0,sp:"TBD",sg:0},
{t:"Turkey",a:1.42,d:1.18,p:1.44,gp:12,w:6,dr:2,l:4,gf:18,ga:14,pt:20,co:5.25,so:4.63,ha:1.18,sc:"TBD",gl:0,sp:"TBD",sg:0},
{t:"South Korea",a:1.29,d:1.06,p:1.43,gp:12,w:6,dr:2,l:4,gf:16,ga:12,pt:20,co:5.1,so:4.44,ha:1.18,sc:"TBD",gl:0,sp:"TBD",sg:0},
{t:"Austria",a:1.29,d:1.06,p:1.43,gp:12,w:6,dr:2,l:4,gf:16,ga:12,pt:20,co:5.1,so:4.44,ha:1.18,sc:"TBD",gl:0,sp:"TBD",sg:0},
{t:"Nigeria",a:1.17,d:0.94,p:1.43,gp:12,w:6,dr:2,l:4,gf:14,ga:10,pt:20,co:4.95,so:4.25,ha:1.18,sc:"TBD",gl:0,sp:"TBD",sg:0},
{t:"Ukraine",a:1.28,d:1.07,p:1.41,gp:12,w:5,dr:4,l:3,gf:16,ga:12,pt:19,co:5.09,so:4.42,ha:1.18,sc:"TBD",gl:0,sp:"TBD",sg:0},
{t:"Ecuador",a:1.28,d:1.07,p:1.41,gp:12,w:5,dr:4,l:3,gf:16,ga:12,pt:19,co:5.09,so:4.42,ha:1.18,sc:"TBD",gl:0,sp:"TBD",sg:0},
{t:"Sweden",a:1.16,d:1.06,p:1.30,gp:12,w:5,dr:3,l:4,gf:14,ga:12,pt:18,co:4.95,so:4.25,ha:1.18,sc:"TBD",gl:0,sp:"TBD",sg:0},
{t:"Poland",a:1.23,d:1.12,p:1.30,gp:12,w:5,dr:3,l:4,gf:15,ga:13,pt:18,co:5.02,so:4.34,ha:1.18,sc:"TBD",gl:0,sp:"TBD",sg:0},
{t:"Romania",a:1.16,d:1.06,p:1.30,gp:12,w:5,dr:3,l:4,gf:14,ga:12,pt:18,co:4.95,so:4.25,ha:1.18,sc:"TBD",gl:0,sp:"TBD",sg:0},
{t:"Saudi Arabia",a:1.16,d:1.06,p:1.30,gp:12,w:5,dr:3,l:4,gf:14,ga:12,pt:18,co:4.95,so:4.25,ha:1.18,sc:"TBD",gl:0,sp:"TBD",sg:0},
{t:"Czech Republic",a:1.17,d:1.18,p:1.19,gp:12,w:5,dr:3,l:4,gf:14,ga:14,pt:18,co:4.96,so:4.26,ha:1.18,sc:"TBD",gl:0,sp:"TBD",sg:0},
{t:"Canada",a:1.17,d:1.18,p:1.19,gp:12,w:5,dr:2,l:5,gf:14,ga:14,pt:17,co:4.96,so:4.26,ha:1.18,sc:"TBD",gl:0,sp:"TBD",sg:0},
{t:"Slovakia",a:1.11,d:1.18,p:1.14,gp:12,w:5,dr:2,l:5,gf:13,ga:14,pt:17,co:4.89,so:4.17,ha:1.18,sc:"TBD",gl:0,sp:"TBD",sg:0},
{t:"Albania",a:1.05,d:1.18,p:1.06,gp:12,w:4,dr:4,l:4,gf:12,ga:14,pt:16,co:4.81,so:4.07,ha:1.18,sc:"TBD",gl:0,sp:"TBD",sg:0},
{t:"Wales",a:1.05,d:1.18,p:1.06,gp:12,w:4,dr:3,l:5,gf:12,ga:14,pt:15,co:4.81,so:4.07,ha:1.18,sc:"TBD",gl:0,sp:"TBD",sg:0},
{t:"Iraq",a:1.05,d:1.18,p:1.06,gp:12,w:4,dr:3,l:5,gf:12,ga:14,pt:15,co:4.81,so:4.07,ha:1.18,sc:"TBD",gl:0,sp:"TBD",sg:0},
{t:"Bosnia",a:1.11,d:1.30,p:1.01,gp:12,w:4,dr:3,l:5,gf:13,ga:16,pt:15,co:4.88,so:4.17,ha:1.18,sc:"TBD",gl:0,sp:"TBD",sg:0},
{t:"DR Congo",a:1.05,d:1.30,p:0.95,gp:12,w:4,dr:2,l:6,gf:12,ga:16,pt:14,co:4.81,so:4.08,ha:1.18,sc:"TBD",gl:0,sp:"TBD",sg:0},
{t:"N. Ireland",a:0.92,d:1.19,p:0.94,gp:12,w:3,dr:4,l:5,gf:10,ga:14,pt:13,co:4.66,so:3.88,ha:1.18,sc:"TBD",gl:0,sp:"TBD",sg:0},
{t:"Ireland",a:0.93,d:1.30,p:0.82,gp:12,w:3,dr:4,l:5,gf:10,ga:16,pt:13,co:4.66,so:3.89,ha:1.18,sc:"TBD",gl:0,sp:"TBD",sg:0},
{t:"N. Macedonia",a:0.93,d:1.30,p:0.82,gp:12,w:3,dr:3,l:6,gf:10,ga:16,pt:12,co:4.66,so:3.89,ha:1.18,sc:"TBD",gl:0,sp:"TBD",sg:0},
{t:"Jamaica",a:0.93,d:1.30,p:0.82,gp:12,w:3,dr:3,l:6,gf:10,ga:16,pt:12,co:4.66,so:3.89,ha:1.18,sc:"TBD",gl:0,sp:"TBD",sg:0},
{t:"Kosovo",a:0.94,d:1.42,p:0.71,gp:12,w:3,dr:3,l:6,gf:10,ga:18,pt:12,co:4.67,so:3.9,ha:1.18,sc:"TBD",gl:0,sp:"TBD",sg:0},
{t:"Bolivia",a:0.94,d:1.42,p:0.71,gp:12,w:3,dr:2,l:7,gf:10,ga:18,pt:11,co:4.67,so:3.9,ha:1.18,sc:"TBD",gl:0,sp:"TBD",sg:0},
{t:"Suriname",a:0.81,d:1.43,p:0.58,gp:12,w:2,dr:3,l:7,gf:8,ga:18,pt:9,co:4.52,so:3.72,ha:1.18,sc:"TBD",gl:0,sp:"TBD",sg:0},
{t:"New Caledonia",a:0.70,d:1.79,p:0.12,gp:12,w:1,dr:2,l:9,gf:6,ga:24,pt:5,co:4.39,so:3.55,ha:1.18,sc:"TBD",gl:0,sp:"TBD",sg:0},
]},
};

// Bayesian Engine
class E{constructor(){this.t={};this.ha=1.2;this.av=1.39;this.n=10000;this.rho=-0.11}
load(r,av){this.av=av;r.forEach(x=>{this.t[x.t]={as:x.a*5,ar:5,ds:x.d*5,dr:5,hf:x.ha||1.2,co:x.co||5,so:x.so||4}})}
sg(s,r){if(s<1)return this.sg(s+1,r)*Math.pow(Math.random(),1/s);const d=s-1/3,c=1/Math.sqrt(9*d);while(true){let x,v;do{x=this.rn();v=1+c*x}while(v<=0);v=v*v*v;const u=Math.random();if(u<1-.0331*(x*x)*(x*x))return d*v/r;if(Math.log(u)<.5*x*x+d*(1-v+Math.log(v)))return d*v/r}}
rn(){return Math.sqrt(-2*Math.log(1-Math.random()))*Math.cos(2*Math.PI*Math.random())}
sp(l){const L=Math.exp(-Math.min(l,20));let k=0,p=1;do{k++;p*=Math.random()}while(p>L);return k-1}
dc(x,y,lh,la){if(x===0&&y===0)return 1-lh*la*this.rho;if(x===1&&y===0)return 1+la*this.rho;if(x===0&&y===1)return 1+lh*this.rho;if(x===1&&y===1)return 1-this.rho;return 1}
pCdf(mean,k){let s=0;for(let i=0;i<=k;i++){s+=Math.exp(-mean+i*Math.log(Math.max(mean,.01))-this.lgm(i+1))}return s}
lgm(z){if(z<=0)return 0;if(z<=2)return Math.log(1);let s=0;let x=z;while(x>2){x--;s+=Math.log(x)}return s}
predict(ht,at){const h=this.t[ht],a=this.t[at];if(!h||!a)return null;let hw=0,dr=0,aw=0,tg=0,ta=0,o=0,b=0,acc=0;const sc={};const mxa=this.n*3;let att=0;
while(acc<this.n&&att<mxa){att++;const hA=this.sg(h.as,h.ar),hD=this.sg(h.ds,h.dr),aA=this.sg(a.as,a.ar),aD=this.sg(a.ds,a.dr);
let lH=Math.max(.15,Math.min(5.5,hA*(aD/this.av)*(h.hf||this.ha))),lA=Math.max(.15,Math.min(5.5,aA*(hD/this.av)));
const g=this.sp(lH),c=this.sp(lA);const tau=this.dc(g,c,lH,lA);if(tau<0.01||Math.random()>tau)continue;
acc++;tg+=g;ta+=c;const k=`${g}-${c}`;sc[k]=(sc[k]||0)+1;if(g>c)hw++;else if(g===c)dr++;else aw++;if(g+c>2)o++;if(g>0&&c>0)b++}
const n=acc||1,ss=Object.entries(sc).sort((a,b)=>b[1]-a[1]).slice(0,8);
const tc=h.co+a.co,ts=h.so+a.so;
const oc8=(1-this.pCdf(tc,8))*100,uc11=(this.pCdf(tc,11))*100,os7=(1-this.pCdf(ts,7))*100,us9=(this.pCdf(ts,9))*100,us10=(this.pCdf(ts,10))*100;const txg=tg/n+ta/n,o15=(1-this.pCdf(txg,1))*100;
return{hw:(hw/n*100).toFixed(1),dr:(dr/n*100).toFixed(1),aw:(aw/n*100).toFixed(1),eh:(tg/n).toFixed(2),ea:(ta/n).toFixed(2),o25:(o/n*100).toFixed(1),bt:(b/n*100).toFixed(1),ts:ss.map(([s,c])=>({score:s,prob:(c/n*100).toFixed(1)})),ml:ss[0]?.[0]||"1-1",oc8:oc8.toFixed(1),uc11:uc11.toFixed(1),os7:os7.toFixed(1),us9:us9.toFixed(1),us10:us10.toFixed(1),tc:tc.toFixed(1),tst:ts.toFixed(1),o15:o15.toFixed(1)}}}

const C={bg:"#0a0e17",cd:"#111827",bd:"#1e293b",ac:"#22d3ee",ad:"#0e7490",gn:"#34d399",rd:"#f87171",am:"#fbbf24",pu:"#a78bfa",tx:"#e2e8f0",mu:"#94a3b8",dm:"#475569"};
const LC={"Premier League":"#3b0764","La Liga":"#7c2d12","Serie A":"#1e3a5f",Bundesliga:"#4a1c1c","Ligue 1":"#1a2e44","Champions League":"#0f2847","Europa League":"#1a3a1a","Conference League":"#3a2a1a","Championship":"#2d1a4e","League One":"#1a3a2e","League Two":"#3a2a2a","International":"#1a2a3a"};

const Cd=({children,title})=>(<div style={{background:C.cd,border:`1px solid ${C.bd}`,borderRadius:12,padding:"16px 20px"}}>{title&&<h3 style={{color:C.ac,fontSize:11,fontWeight:600,textTransform:"uppercase",letterSpacing:1.5,margin:"0 0 12px",fontFamily:"monospace"}}>{title}</h3>}{children}</div>);
const PB=({label,value,color})=>(<div style={{marginBottom:7}}><div style={{display:"flex",justifyContent:"space-between",marginBottom:2}}><span style={{color:C.tx,fontSize:12}}>{label}</span><span style={{color,fontSize:12,fontWeight:600,fontFamily:"monospace"}}>{value}%</span></div><div style={{background:C.bd,borderRadius:5,height:6,overflow:"hidden"}}><div style={{width:`${value}%`,height:"100%",background:`linear-gradient(90deg,${color}88,${color})`,borderRadius:5,transition:"width 0.5s"}}/></div></div>);

export default function App(){
  const[lg,setLg]=useState("Premier League");
  const[tab,setTab]=useState("ratings");
  const[ht,setHt]=useState("");const[at,setAt]=useState("");
  const[pred,setPred]=useState(null);
  const[eng]=useState(()=>new E());
  const ld=D[lg];const names=ld.r.map(x=>x.t);

  useEffect(()=>{eng.ha=ld.ha;eng.load(ld.r,ld.apm/2);setHt(names[0]);setAt(names[1]);setPred(null)},[lg]);
  useEffect(()=>{if(ht&&at&&ht!==at){eng.ha=ld.ha;eng.load(ld.r,ld.apm/2);setPred(eng.predict(ht,at))}},[ht,at,lg]);

  const tabs=[{id:"ratings",l:"Ratings"},{id:"predict",l:"Predict"},{id:"table",l:"Table"}];

  return(<div style={{background:C.bg,minHeight:"100vh",color:C.tx,fontFamily:"'Inter',-apple-system,sans-serif"}}>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet"/>
  <div style={{background:`linear-gradient(135deg,${LC[lg]}44,${C.cd})`,borderBottom:`1px solid ${C.bd}`,padding:"20px 24px 14px"}}>
    <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:4}}>
      <div style={{width:8,height:8,borderRadius:"50%",background:C.gn,boxShadow:`0 0 8px ${C.gn}66`}}/>
      <h1 style={{fontSize:18,fontWeight:700,margin:0,background:`linear-gradient(135deg,${C.ac},${C.pu})`,WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent"}}>Bayesian Betting Engine</h1>
      <span style={{fontSize:10,color:C.dm,fontFamily:"monospace",marginLeft:"auto"}}>Mar 2026</span>
    </div>
    <p style={{color:C.mu,fontSize:11,margin:"2px 0 12px 18px"}}>v4: Dixon-Coles + SoS + NegBin + per-team HA + form weighting</p>
    <div style={{display:"flex",gap:4,marginBottom:10,flexWrap:"wrap"}}>
      {Object.entries(D).map(([n,x])=>(<button key={n} onClick={()=>setLg(n)} style={{background:lg===n?`${LC[n]}88`:"transparent",border:`1px solid ${lg===n?C.ac+"55":C.bd}`,color:lg===n?C.ac:C.mu,padding:"6px 12px",borderRadius:7,cursor:"pointer",fontSize:11,fontWeight:600,fontFamily:"monospace",whiteSpace:"nowrap"}}>{x.f} {n}</button>))}
    </div>
    <div style={{display:"flex",gap:4}}>
      {tabs.map(x=>(<button key={x.id} onClick={()=>setTab(x.id)} style={{background:tab===x.id?C.ad+"44":"transparent",border:`1px solid ${tab===x.id?C.ac+"55":C.bd}`,color:tab===x.id?C.ac:C.mu,padding:"6px 14px",borderRadius:7,cursor:"pointer",fontSize:11,fontWeight:600,fontFamily:"monospace"}}>{x.l}</button>))}
    </div>
  </div>
  <div style={{padding:"16px 18px 48px",maxWidth:860,margin:"0 auto"}}>
    <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:10,marginBottom:16}}>
      {[{l:"Goals",v:ld.tg,c:C.ac},{l:"Avg/Match",v:ld.apm,c:C.tx},{l:"Matches",v:ld.tm,c:C.mu},{l:"Teams",v:ld.n,c:C.mu}].map(s=>(
        <div key={s.l} style={{background:C.cd,border:`1px solid ${C.bd}`,borderRadius:8,padding:"10px 0",textAlign:"center"}}>
          <div style={{fontSize:20,fontWeight:700,color:s.c,fontFamily:"monospace"}}>{s.v}</div>
          <div style={{fontSize:9,color:C.dm,textTransform:"uppercase",letterSpacing:1,marginTop:2}}>{s.l}</div>
        </div>))}
    </div>

    {/* CL Fixtures */}
    {(lg==="Champions League"||lg==="Europa League"||lg==="Conference League"||lg==="International")&&tab==="ratings"&&ld.fx&&(<div style={{marginBottom:14}}><Cd title={lg==="International"?"World Cup Playoff Semi-Finals":"Round of 16 Fixtures"}>{ld.fx.map((f,i)=>{
      const hR=ld.r.find(x=>x.t===f.h),aR=ld.r.find(x=>x.t===f.aw);
      const hP=hR?.p||1,aP=aR?.p||1,tot=hP+aP;
      return(<div key={i} style={{background:C.bg,border:`1px solid ${C.bd}`,borderRadius:8,padding:"8px 12px",marginBottom:6}}>
        <div style={{fontSize:10,color:C.dm,fontFamily:"monospace",marginBottom:4}}>{f.dt}</div>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
          <span style={{fontWeight:600,fontSize:13,flex:1}}>{f.h}</span>
          <div style={{fontFamily:"monospace",fontSize:12}}><span style={{color:C.gn}}>{(hP/tot*100).toFixed(0)}%</span><span style={{color:C.dm,margin:"0 8px"}}>vs</span><span style={{color:C.rd}}>{(aP/tot*100).toFixed(0)}%</span></div>
          <span style={{fontWeight:600,fontSize:13,flex:1,textAlign:"right"}}>{f.aw}</span>
        </div>
      </div>)})}</Cd></div>)}

    {/* RATINGS */}
    {tab==="ratings"&&(<div style={{display:"flex",flexDirection:"column",gap:14}}>
      <Cd title={`Attack vs Defense - Top 10`}>
        <ResponsiveContainer width="100%" height={260}><BarChart data={ld.r.slice(0,10).map(x=>({name:x.t.length>11?x.t.slice(0,10)+"...":x.t,attack:x.a,defense:x.d}))} margin={{top:5,right:15,left:0,bottom:5}}>
          <CartesianGrid strokeDasharray="3 3" stroke={C.bd}/><XAxis dataKey="name" tick={{fill:C.mu,fontSize:8}} axisLine={false} tickLine={false} angle={-30} textAnchor="end" height={55}/>
          <YAxis tick={{fill:C.dm,fontSize:9}} axisLine={false} tickLine={false}/><Tooltip contentStyle={{background:C.cd,border:`1px solid ${C.bd}`,borderRadius:8,color:C.tx}}/>
          <Legend wrapperStyle={{color:C.mu,fontSize:10}}/><Bar dataKey="attack" name="Attack" fill={C.gn} radius={[3,3,0,0]} barSize={14}/><Bar dataKey="defense" name="Defense" fill={C.rd} radius={[3,3,0,0]} barSize={14}/>
        </BarChart></ResponsiveContainer>
      </Cd>
      <Cd title="Attack-Defense Landscape">
        <ResponsiveContainer width="100%" height={260}><ScatterChart margin={{top:15,right:15,bottom:15,left:10}}>
          <CartesianGrid strokeDasharray="3 3" stroke={C.bd}/><XAxis dataKey="x" name="Attack" tick={{fill:C.mu,fontSize:9}} axisLine={false}/>
          <YAxis dataKey="y" name="Defense" tick={{fill:C.mu,fontSize:9}} axisLine={false} reversed/><ZAxis dataKey="z" range={[40,160]}/>
          <Tooltip cursor={{strokeDasharray:"3 3"}} contentStyle={{background:C.cd,border:`1px solid ${C.bd}`,borderRadius:8,color:C.tx}} formatter={(v,n)=>[v.toFixed(3),n]} labelFormatter={(_,p)=>p?.[0]?.payload?.name||""}/>
          <Scatter data={ld.r.map(x=>({name:x.t,x:x.a,y:x.d,z:x.p}))} fill={C.ac}/>
        </ScatterChart></ResponsiveContainer>
      </Cd>
    </div>)}

    {/* PREDICT */}
    {tab==="predict"&&(<div style={{display:"flex",flexDirection:"column",gap:14}}>
      <Cd title="Custom Match">
        <div style={{display:"grid",gridTemplateColumns:"1fr auto 1fr",gap:12,alignItems:"center"}}>
          <div><label style={{fontSize:9,color:C.mu,textTransform:"uppercase",letterSpacing:1,display:"block",marginBottom:5}}>Home</label>
            <select value={ht} onChange={e=>setHt(e.target.value)} style={{width:"100%",background:C.bg,border:`1px solid ${C.bd}`,color:C.tx,padding:"8px",borderRadius:6,fontSize:12}}>{names.map(t=><option key={t} value={t}>{t}</option>)}</select></div>
          <div style={{color:C.dm,fontSize:11,fontWeight:700,fontFamily:"monospace",paddingTop:16}}>vs</div>
          <div><label style={{fontSize:9,color:C.mu,textTransform:"uppercase",letterSpacing:1,display:"block",marginBottom:5}}>Away</label>
            <select value={at} onChange={e=>setAt(e.target.value)} style={{width:"100%",background:C.bg,border:`1px solid ${C.bd}`,color:C.tx,padding:"8px",borderRadius:6,fontSize:12}}>{names.map(t=><option key={t} value={t}>{t}</option>)}</select></div>
        </div>
      </Cd>
      {pred&&ht!==at&&(()=>{
        const hR=ld.r.find(x=>x.t===ht),aR=ld.r.find(x=>x.t===at);
        return(<>
        <Cd title="Match Outcome">
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:14,marginBottom:14}}>
            {[{l:ht,v:pred.hw,c:C.gn},{l:"Draw",v:pred.dr,c:C.am},{l:at,v:pred.aw,c:C.rd}].map(s=>(<div key={s.l} style={{textAlign:"center"}}><div style={{fontSize:24,fontWeight:700,color:s.c,fontFamily:"monospace"}}>{s.v}%</div><div style={{fontSize:10,color:C.mu,marginTop:2}}>{s.l}</div></div>))}
          </div>
          <div style={{display:"flex",borderRadius:7,overflow:"hidden",height:8}}>
            <div style={{width:`${pred.hw}%`,background:C.gn}}/><div style={{width:`${pred.dr}%`,background:C.am}}/><div style={{width:`${pred.aw}%`,background:C.rd}}/>
          </div>
        </Cd>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:14}}>
          <Cd title="Expected Goals">
            <div style={{display:"flex",alignItems:"center",justifyContent:"center",gap:16,marginBottom:14}}>
              <div style={{textAlign:"center"}}><div style={{fontSize:30,fontWeight:700,color:C.gn,fontFamily:"monospace"}}>{pred.eh}</div><div style={{fontSize:9,color:C.mu}}>{ht}</div></div>
              <div style={{fontSize:16,color:C.dm,fontFamily:"monospace"}}>-</div>
              <div style={{textAlign:"center"}}><div style={{fontSize:30,fontWeight:700,color:C.rd,fontFamily:"monospace"}}>{pred.ea}</div><div style={{fontSize:9,color:C.mu}}>{at}</div></div>
            </div>
            <div style={{textAlign:"center",padding:"7px 0",background:C.bg,borderRadius:6}}>
              <div style={{fontSize:9,color:C.dm}}>MOST LIKELY</div><div style={{fontSize:20,fontWeight:700,color:C.ac,fontFamily:"monospace"}}>{pred.ml}</div>
            </div>
          </Cd>
          <Cd title="Profitable Markets">
            <div style={{fontSize:9,color:C.dm,marginBottom:8,fontFamily:"monospace"}}>🔵 CORNERS (proj: {pred.tc}) • 🟢 SOT (proj: {pred.tst}) • ⚽ GOALS (xG: {pred.eh}-{pred.ea})</div>
            <PB label="Over 1.5 Goals" value={pred.o15} color={C.ac}/>
            <PB label="Over 8.5 Corners" value={pred.oc8} color={C.pu}/>
            <PB label="Under 11.5 Corners" value={pred.uc11} color={C.pu}/>
            <PB label="Over 7.5 SoT" value={pred.os7} color={C.gn}/>
            <PB label="Under 9.5 SoT" value={pred.us9} color={C.gn}/>
            <PB label="Under 10.5 SoT" value={pred.us10} color={C.gn}/>
          </Cd>
        </div>
        {/* Stats & Players */}
        {hR&&aR&&(<div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:14}}>
          <Cd title="Match Stats">
            {[{l:"Corners/game",h:hR.co,a:aR.co,c:C.pu},{l:"Shots on Target/game",h:hR.so,a:aR.so,c:C.gn}].map(s=>(<div key={s.l} style={{marginBottom:10}}>
              <div style={{fontSize:10,color:C.mu,marginBottom:4}}>{s.l}</div>
              <div style={{display:"flex",justifyContent:"space-between",fontSize:13}}><span style={{color:C.tx}}>{ht}: <b style={{color:s.c,fontFamily:"monospace"}}>{s.h}</b></span><span style={{color:C.tx}}>{at}: <b style={{color:s.c,fontFamily:"monospace"}}>{s.a}</b></span></div>
              <div style={{textAlign:"center",fontSize:11,color:C.dm,marginTop:2}}>Total: <span style={{color:s.c,fontWeight:700,fontFamily:"monospace"}}>{(s.h+s.a).toFixed(1)}</span></div>
            </div>))}
          </Cd>
          <Cd title="Key Players">
            {[{team:ht,r:hR,c:C.gn},{team:at,r:aR,c:C.rd}].map(({team,r,c})=>(<div key={team} style={{marginBottom:8}}>
              <div style={{fontSize:11,fontWeight:600,color:c,marginBottom:4}}>{team}</div>
              <div style={{display:"flex",justifyContent:"space-between",fontSize:12,marginBottom:2}}><span>{r.sc}</span><span style={{color:C.am,fontWeight:700,fontFamily:"monospace"}}>{r.gl}G</span></div>
              <div style={{display:"flex",justifyContent:"space-between",fontSize:12}}><span style={{color:C.mu}}>{r.sp} (SoT)</span><span style={{color:C.gn,fontWeight:600,fontFamily:"monospace"}}>{r.sg}/g</span></div>
            </div>))}
          </Cd>
        </div>)}
        <Cd title="Score Distribution">
          <ResponsiveContainer width="100%" height={160}><BarChart data={pred.ts} margin={{top:5,right:10,left:10,bottom:5}}>
            <XAxis dataKey="score" tick={{fill:C.mu,fontSize:10,fontFamily:"monospace"}} axisLine={false} tickLine={false}/>
            <YAxis tick={{fill:C.dm,fontSize:8}} axisLine={false} tickLine={false} unit="%"/>
            <Tooltip contentStyle={{background:C.cd,border:`1px solid ${C.bd}`,borderRadius:8,color:C.tx,fontFamily:"monospace"}} formatter={v=>[`${v}%`,'Prob']}/>
            <Bar dataKey="prob" radius={[4,4,0,0]}>{pred.ts.map((_,i)=><Cell key={i} fill={i===0?C.ac:`${C.ac}${Math.max(30,90-i*12).toString(16)}`}/>)}</Bar>
          </BarChart></ResponsiveContainer>
        </Cd>
        </>)})()}
    </div>)}

    {/* TABLE */}
    {tab==="table"&&(<>
      <Cd title={`${ld.f} ${lg} Power Rankings`}>
        <div style={{overflowX:"auto"}}><table style={{width:"100%",borderCollapse:"collapse",fontSize:11}}>
          <thead><tr style={{borderBottom:`1px solid ${C.bd}`}}>
            {["#","Team","GP","W","D","L","GF","GA","Pts","PWR","COR","SOT","Top Scorer","G","SoT Leader","SoT/g"].map(h=>(
              <th key={h} style={{padding:"6px 5px",textAlign:h==="Team"||h==="Top Scorer"||h==="SoT Leader"?"left":"center",color:C.mu,fontSize:9,textTransform:"uppercase",letterSpacing:.5,fontFamily:"monospace",whiteSpace:"nowrap"}}>{h}</th>))}
          </tr></thead>
          <tbody>{ld.r.map((r,i)=>{const isEuro=lg==="Champions League"||lg==="Europa League"||lg==="Conference League"||lg==="International";const ucl=isEuro?8:4;const rel=isEuro?999:ld.n-3;
            return(<tr key={r.t} style={{borderBottom:`1px solid ${C.bd}15`,background:i<ucl?`${C.ac}06`:i>=rel?`${C.rd}06`:"transparent"}}>
              <td style={{padding:"7px 4px",textAlign:"center",color:i<ucl?C.ac:i>=rel?C.rd:C.dm,fontFamily:"monospace",fontWeight:600,fontSize:10}}>{i+1}</td>
              <td style={{padding:"7px 4px",fontWeight:600,fontSize:12,whiteSpace:"nowrap"}}>{r.t}</td>
              <td style={{padding:"7px 3px",textAlign:"center",color:C.mu,fontFamily:"monospace"}}>{r.gp}</td>
              <td style={{padding:"7px 3px",textAlign:"center",color:C.gn,fontFamily:"monospace"}}>{r.w}</td>
              <td style={{padding:"7px 3px",textAlign:"center",color:C.am,fontFamily:"monospace"}}>{r.dr}</td>
              <td style={{padding:"7px 3px",textAlign:"center",color:C.rd,fontFamily:"monospace"}}>{r.l}</td>
              <td style={{padding:"7px 3px",textAlign:"center",fontFamily:"monospace"}}>{r.gf}</td>
              <td style={{padding:"7px 3px",textAlign:"center",fontFamily:"monospace"}}>{r.ga}</td>
              <td style={{padding:"7px 3px",textAlign:"center",fontFamily:"monospace",fontWeight:700}}>{r.pt}</td>
              <td style={{padding:"7px 3px",textAlign:"center",fontFamily:"monospace",fontWeight:700,color:r.p>2?C.ac:r.p<.8?C.rd:C.tx}}>{r.p.toFixed(2)}</td>
              <td style={{padding:"7px 3px",textAlign:"center",color:C.pu,fontFamily:"monospace"}}>{r.co}</td>
              <td style={{padding:"7px 3px",textAlign:"center",color:C.gn,fontFamily:"monospace"}}>{r.so}</td>
              <td style={{padding:"7px 4px",fontSize:11,whiteSpace:"nowrap"}}>{r.sc}</td>
              <td style={{padding:"7px 3px",textAlign:"center",color:C.am,fontFamily:"monospace",fontWeight:600}}>{r.gl}</td>
              <td style={{padding:"7px 4px",fontSize:11,whiteSpace:"nowrap",color:C.mu}}>{r.sp}</td>
              <td style={{padding:"7px 3px",textAlign:"center",color:C.gn,fontFamily:"monospace"}}>{r.sg}</td>
            </tr>)})}</tbody>
        </table></div>
      </Cd>
    </>)}
  </div></div>)}
