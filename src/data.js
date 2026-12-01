import arnco from "./img/arnco.jpeg"
import bethel from "./img/bethel.jpeg"
import bethlehem from "./img/bethlehem.jpeg"
import change from "./img/change.jpeg"
import corinth from "./img/corinth.jpeg"
import crossroads from "./img/crossroads.jpeg"
import mark from "./img/mike.png";
import cort from "./img/courtney.jpeg"
import stan from "./img/stan.jpeg"
import steve from "./img/steve.jpeg"
import ken from "./img/ken.jpeg"


export default {
    churchList: [
        {
            id: 1,
            title: "Arnco",
            img: arnco,
            location: "Newnan",
            pastor: "Rev. Tim Stitcher",
            phone: "678-423-8503",
            link: "https://arncobaptist.com/"
        },
        {
            id: 2,
            title: "Bethel",
            img: bethel,
            location: "Luthersvile",
            pastor: "Rev. Kenny Heinzel",
            phone: "770-927-6806",
            link: "https://www.bborm.org/"
        },
        {
            id: 3,
            title: "Bethlehem",
            img: bethlehem,
            location: "Newnan",
            pastor: "",
            phone: "",
            link: "http://bethlehemnewnan.com/"
        },
        {
            id: 4,
            title: "Change",
            img: change,
            location: "Grantville",
            pastor: "Rev. T.J. Boyd",
            phone: "470-202-1770",
            link: "https://wearechangechurch.com/"
        },
        {
            id: 5,
            title: "Corinth",
            img: corinth,
            location: "Newnan",
            pastor: "Rev. Eddie Wood",
            phone: "",
            link: ""
        },{
            id: 6,
            title: "Crossroads",
            img: crossroads,
            location: "Newnan",
            pastor: "Dr. Ken Adams",
            phone: "770-254-0291",
            link: "https://www.crossroadsonline.org/thomas-crossroads"
        }
    ],

    staff: [
        {
            id: 1,
            name: "Mark Powell",
            title: "Associational Missionary",
            img: mark
        },
        {
            id: 2,
            name: "Cortney Rogers",
            title: "Missionary Assistant",
            img: cort
        },
        {
            id: 3,
            name: "Rev. Stan Patterson",
            title: "Moderator",
            img: stan
        },
        {
            id: 4,
            name: "Rev. Steve Bullard",
            title: "Vice Moderator",
            img: steve
        },
        {
            id: 5,
            name: "Ken Norton",
            title: "Treasurer",
            img: ken
        }
    ]
}