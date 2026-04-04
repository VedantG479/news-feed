export let worldNews = []
export let topicNews = new Map()

export async function getNews(category){
    const response = await fetch(`http://localhost:3000/news?q=${category}`);
    const data = await response.json();

    if(category == 'world') worldNews = data.articles
    else    topicNews.set(category, data.articles)
}