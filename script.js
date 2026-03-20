function init() {
  render();
}

function render() {
  let content = document.getElementById("content");
  content.innerHTML = "";

  for (let i = 0; i < books.length; i++) {
    const book = books[i];
    
    let likedClass;
    if (book.liked) {
      likedClass = "liked";
    } else {
      likedClass = "";
    }
    
    content.innerHTML += createBookCardHtml(book, i, likedClass);
    renderBookComments(i);
  }
}

function renderBookComments(bookIndex) {
  let container = document.getElementById(`comment-list-${bookIndex}`);
  let comments = books[bookIndex].comments;
  let html = "<strong>Kommentare:</strong><br>";

  if (comments.length == 0) {
    html += "Noch keine Kommentare...";
  } else {
    for (let j = 0; j < comments.length; j++) {
      html += `<div class="comment-item"><strong>[${comments[j].name}]</strong>: ${comments[j].comment}</div>`;
    }
  }
  container.innerHTML = html;
}

function toggleLike(index) {
  let book = books[index];
  let heartIcon = document.getElementById(`heart-${index}`);
  let likeSpan = document.getElementById(`like-count-${index}`);

  if (book.liked) {
    book.likes--;
    book.liked = false;
    heartIcon.classList.remove("liked");
  } else {
    book.likes++;
    book.liked = true;
    heartIcon.classList.add("liked");
  }

  likeSpan.innerText = book.likes;
}

function addComment(index) {
  let input = document.getElementById(`input-${index}`);
  let val = input.value;

  if (val.trim() != "") {
    books[index].comments.push({
      name: "Gast",
      comment: val,
    });
    
    input.value = "";
    renderBookComments(index);
  } else {
    alert("Leeres Kommentar kann nicht hinzugefügt werden!");
  }
}