const people = [
    {
        id: 1,

        profile: {
            quote: "凌晨四點，我每天都在和太陽比賽。",
            job: "早餐店老闆",
            story: "有一次客人忘了帶錢。",
            trait: "耐心"
        },

        appearance: {
          skinColor: "#E6C29F",
          clothesColor: "#4F83CC"
        },

    position: {
        x: 40,
        y: 160
    },

    interaction: {
        readCount: 0
    }
    },

    {
        id: 2,

        profile: {
            quote: "魚市場比鬧鐘還準。",
            job: "魚販",
            story: "每天凌晨兩點開始工作。",
            trait: "豪爽"
        },

        appearance: {
            skinColor: "#C9986A",
            clothesColor: "#E67E22"
        },
        position: {
        x: 130,
        y: 230
        },

        interaction: {
            readCount: 0
        }
    },

    {
        id: 3,

        profile: {
            quote: "鞋子也是有生命的。",
            job: "修鞋師",
            story: "修了四十年的鞋。",
            trait: "細心"
        },

        appearance: {
            skinColor: "#DDB892",
            clothesColor: "#27AE60"
        },
        position: {
        x: 230,
        y: 180
        },

        interaction: {
            readCount: 0
        }
    }
];


const peopleArea = document.getElementById("people-area");

let currentBubble = null;

for (const person of people) {
    const personElement = document.createElement("div");
    personElement.classList.add("person");

    personElement.style.left = person.position.x + "px";
    personElement.style.top = person.position.y + "px";

    const bubbleElement = document.createElement("div");
    bubbleElement.classList.add("story-bubble");
    bubbleElement.textContent = person.profile.quote;

    const shadowElement = document.createElement("div");
    shadowElement.classList.add("person-shadow");

    const headElement = document.createElement("div");
    headElement.classList.add("person-head");
    headElement.style.backgroundColor = person.appearance.skinColor;

    const bodyElement = document.createElement("div");
    bodyElement.classList.add("person-body");
    bodyElement.style.backgroundColor = person.appearance.clothesColor;

    personElement.appendChild(bubbleElement);
    personElement.appendChild(shadowElement);
    personElement.appendChild(headElement);
    personElement.appendChild(bodyElement);

    personElement.addEventListener("click", function () {

    if (currentBubble === bubbleElement) {

        bubbleElement.classList.remove("show");
        currentBubble = null;
        return;

    }

    if (currentBubble !== null) {
        currentBubble.classList.remove("show");
    }

    person.interaction.readCount = person.interaction.readCount + 1;

    const shadowOpacity = Math.min(0.15 + person.interaction.readCount * 0.08, 0.8);

    shadowElement.style.backgroundColor = "rgba(80, 80, 80, " + shadowOpacity + ")";
    bubbleElement.classList.add("show");
    currentBubble = bubbleElement;

});

    peopleArea.appendChild(personElement);
}