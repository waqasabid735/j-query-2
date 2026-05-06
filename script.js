$(document).ready(function(){

  // Add item
  $("#addItem").click(function(){

    let itemValue = $("#itemInput").val();

    if(itemValue !== ""){

      // Create list item with delete button
      let newItem = `
        <li class="list-group-item">
          ${itemValue}
          <button class="btn btn-danger btn-sm delete-btn">Delete</button>
        </li>
      `;

      $("#shoppingList").append(newItem);

      // Clear input
      $("#itemInput").val("");
    }

  });

  // Delete item (using traversal)
  $(document).on("click", ".delete-btn", function(){
    $(this).parent().remove();
  });

});