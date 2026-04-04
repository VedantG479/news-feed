import { topicNews, worldNews } from "../data/news.js"

export function renderFeed(){
    renderTopStories()
    renderLocalNews()
}

function renderTopStories(){
    const mainFeed = document.querySelector('.main-feed')
    let mainFeedHTML = `<h2>Top Stories</h2>`
    for(let i = 0; i < 2 && i < worldNews.length; i++){
        const {author, title, url, urlToImage, source} = worldNews[i]
        mainFeedHTML += `<a href="${url}" style="text-decoration: none; color: inherit;" target="new">
                            <div class="card large">
                                <img src="${urlToImage}" />
                                <h3>${title}</h3>
                                <p>${source.name} • ${author ? author : ''}</p>
                            </div>
                        </a>`
    }
    mainFeed.innerHTML = mainFeedHTML
}

function renderLocalNews(){
    const localFeed = document.querySelector('.side-feed')
    let localFeedHTML = `<h2>Top Stories</h2>`
    const localNews = topicNews.get('India')
    for(let i = 0; i < 5 && i < localNews.length; i++){
        const {author, title, url, source} = localNews[i]
        localFeedHTML += `<a href="${url}" style="text-decoration: none; color: inherit;" target="new">
                            <div class="card small">
                                <h4>S${title}</h4>
                                <p>${source.name} • ${author ? author : ''}</p>
                            </div>
                        </a>`
    }
    localFeed.innerHTML = localFeedHTML
}

export function renderTopicsSectionFeed(){

}

export function renderTopicNews(){
    
}