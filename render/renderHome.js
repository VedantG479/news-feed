import { topics } from "../data/topics.js"
import { renderFeed, renderTopicNews, renderTopicsSectionFeed } from "./renderNews.js"
let timeIntervalId

export function renderHomePage(navId){
    renderNavBar(navId)
    if(navId == 'homeId' || navId == 'followingId'){
        renderFeed()
        renderAllTopics()
    }
    else    renderTopicFeed()
}

function renderNavBar(navId){
    const navBar = document.querySelector('.navbar')
    let navHTML = `<div class="nav-item ${navId == "homeId" ? 'active' : ''}" data-topic-id="homeId">Home</div>
    <div class="nav-item ${navId == "followingId" ? 'active' : ''}" data-topic-id="followingId">Following</div>`

    topics.forEach(({id, topic, active}) => {
        if(active)    navHTML += `<div class="nav-item ${id == navId ? 'active' : ''}" data-topic-id="${id}">${topic}</div>`
    })
    navBar.innerHTML = navHTML
}

function renderTopicFeed(){
    const topicsSection= document.querySelector('.topics-section')
    topicsSection.innerHTML = ''

    renderTopicNews()
}

function renderAllTopics(){
    const topicsSection = document.querySelector('.topics-section')
    let topicsSectionHTML = `<div class="topics-header">
                            <h2>Your Topics</h2>
                            <button class="edit-btn">Edit Topics</button>
                        </div>

                        <div class="topics-grid">`
    topics.forEach(({id, topic, active}) => {
        if(active)  topicsSectionHTML += `<div class="topic-card" data-topic-id="${id}">
                                        <h3>${topic}</h3>
                                        <p>Latest ${topic} updates...</p>
                                       </div>`
    })
    topicsSectionHTML += `</div>`
    topicsSection.innerHTML = topicsSectionHTML

    renderTopicsSectionFeed()
}

export function renderHeader(){
    const date = document.querySelector('.header-left')
    const time = document.querySelector('.header-right')

    date.innerText = new Date().toLocaleDateString('en-GB', {day: 'numeric', month: 'long', year: 'numeric'})

    time.innerText = new Date().toLocaleTimeString('en-US', {hour: 'numeric', minute: '2-digit', hour12: true});

    if(timeIntervalId)  clearInterval(timeIntervalId)
    timeIntervalId = setInterval(() => {
        time.innerText = new Date().toLocaleTimeString('en-US', {hour: 'numeric', minute: '2-digit', hour12: true});
    }, 60000)
}