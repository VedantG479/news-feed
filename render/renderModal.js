import { topics } from "../data/topics.js"
const modal = document.querySelector('.modal')

export function renderModal(show = true){
    modal.classList.toggle('hidden')
    if(show)    renderChips()
}

export function renderChips(){
    const chips = document.querySelector('.chips')
    let chipHTML = ''
    topics.forEach(({id, topic, active}) => {
        chipHTML += `<span class="chip ${active ? 'active' : ''}" data-topic-id=${id}>${topic}</span>`
    })
    chips.innerHTML = chipHTML
}