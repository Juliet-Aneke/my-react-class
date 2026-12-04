function QuoteCard({quote, author}) {
    return (
        <article>
            <p>{quote}</p>
            <h3 className="italic text-2xl">{author}</h3>
        </article>
    )
}

export default QuoteCard;