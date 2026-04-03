import { renderChips } from "../render/renderModal.js"

export let topics = JSON.parse(localStorage.getItem("topics")) || []
export let topicsSelected = localStorage.getItem("topicsSelected") || 0
if(!localStorage.getItem('topics')) initializeTopics()

function initializeTopics(){
    let topicList = ["India", "World", "Politics", "Technology", "Climate", "Sports", "Cricket", "Football", "Iran", "USA", "IPL", "Crypto", "Stock Market", "Business", "Entertainment", "Science", "Health", "Music", "Gaming", "Space", "Wildlife", "Jobs", "Vehicles", "Fashion", "Travel"]

    topicList.forEach((topic) => {
        topics.push({
            id: crypto.randomUUID(),
            topic, 
            active: false
        })
    })
    saveToStorage()
}

export function toggleTopic(id){
    topics.forEach((topic) => {
        if(topic.id == id){
            if(topic.active){
                topic.active = false
                topicsSelected--
            }
            else if(topicsSelected < 6){
                topic.active = true
                topicsSelected++
            }
        }
    })
    renderChips()
}

export function saveTopics(){
    saveToStorage()
}

export function cancelSavedTopics(){
    topics = JSON.parse(localStorage.getItem("topics"))
}

function getTopic(id){
    let matchingTopic
    topics.forEach((topic) => {
        if(topic.id == id) matchingTopic = topic
    })
    return matchingTopic
}

function saveToStorage(){
    localStorage.setItem('topics', JSON.stringify(topics))
    localStorage.setItem('topicsSelected', topicsSelected)
}