const addBtn = document.getElementById('addBtn');
const input = document.getElementById('itemInput');
const itemList = document.getElementById('itemList');

addBtn.addEventListener('click', () => {
    const text = input.value.trim();
    if(text !== "") {
        // Yeni li elementi yarat
        const li = document.createElement('li');
        li.textContent = text;

        // Delete düyməsi yarat
        const delBtn = document.createElement('button');
        delBtn.textContent = 'Delete';
        delBtn.addEventListener('click', () => {
            itemList.removeChild(li);
        });

        // li elementinə düyməni əlavə et
        li.appendChild(delBtn);

        // li elementini siyahıya əlavə et
        itemList.appendChild(li);

        // inputu təmizlə
        input.value = "";
    }
});
