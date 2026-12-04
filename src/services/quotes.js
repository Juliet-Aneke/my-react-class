export async function getAllQuotes() {
    try {
        const response = await fetch("https://dummyjson.com/quotes")
        if (!response.ok) {
            throw new Error(`unable to fetch all quotes: `)
        }
    }
}