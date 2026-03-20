function createBookCardHtml(book, index, likedClass) {
  let pFormatted = book.price.toFixed(2).replace(".", ",") + " €";

  return `
    <div class="book-card">
        <div class="book-title-section"><strong>${book.name}</strong></div>
        <div class="img-placeholder-box"><div class="book-spine"></div></div>
        <div class="info-area">
            <div class="price-row">
                <span class="price-val">${pFormatted}</span>
                <div>
                  <span id="like-count-${index}">${book.likes}</span> 
                  <span id="heart-${index}" class="heart-icon ${likedClass}" onclick="toggleLike(${index})">❤</span>
                </div>
            </div>
            <div style="font-size: 16px; margin-top: 5px">Autor: ${book.author}</div>
            <div style="font-size: 16px">Genre: ${book.genre}</div>
        </div>
        <div class="comments-display" id="comment-list-${index}"></div>
        <div class="input-container">
            <input type="text" id="input-${index}" placeholder="Kommentar schreiben...">
            <span class="send-arrow" onclick="addComment(${index})">➤</span>
        </div>
    </div>`;
}