let add_btn = document.getElementById("add-item-btn")
function add_item()
{
    let new_item_input = document.getElementById("new-item-input")
   
    let shopping_list = document.getElementById("shopping-list")

    let item_value = new_item_input.value

    if(item_value=="")
    {
        console.log("Item cant be empty")
        return
    }
    console.log("user entered : " + item_value)
    let new_item_element = document.createElement("li")
    new_item_element.innerText = item_value
    new_item_element.classList.add("added-item")
    console.log("CSS class added to the new item")
    shopping_list.appendChild(new_item_element)
    console.log("New item added to the shopping list")
    new_item_input.value = ""
    new_item_input.focus()

}
add_btn.addEventListener("click", add_item)