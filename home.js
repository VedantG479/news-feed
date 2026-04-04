import { getNews } from "./data/news.js";
import { cancelSavedTopics, saveTopics, toggleTopic, topics} from "./data/topics.js";
import { renderHeader, renderHomePage } from "./render/renderHome.js";
import { renderModal } from "./render/renderModal.js";

let currTopicSelected = "homeId"
loadNews()

async function loadNews() {
    await getNews("world")
    for(let i = 0; i < topics.length; i++)  await getNews(topics[i].topic)

    renderHeader()
    renderHomePage(currTopicSelected)
}

document.addEventListener('click', (e) => {
    if(e.target.closest('.nav-item')){
        const navItem = e.target.closest('.nav-item')
        currTopicSelected = navItem.dataset.topicId
        renderHomePage(currTopicSelected)
        if(currTopicSelected == "followingId")  scrollToTopics()
    }
    else if(e.target.closest('.edit-btn'))  renderModal(true)
    else if(e.target.closest('.btn')){
        const btn = e.target.closest('.btn')
        if(btn.classList.contains('save')){
            saveTopics()
            renderHomePage(currTopicSelected)
        }
        else    cancelSavedTopics()
        renderModal(false)
    }
    else if(e.target.closest('.chip')){
        const chip = e.target.closest('.chip')
        let id = chip.dataset.topicId 
        toggleTopic(id)
    }    
})

window.addEventListener('scroll', () => {
    if(window.scrollY === 0 && currTopicSelected == "followingId")    renderHomePage("homeId")
});


function scrollToTopics(){
    const topicsSection = document.querySelector('.topics-section')
    topicsSection.scrollIntoView({ behavior: "smooth", block: "start" })
}