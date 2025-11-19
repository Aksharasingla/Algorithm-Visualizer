// ------------------ Placeholder and Input Resize ------------------
const algoInputFormat = {
    "bubbleSort": "Enter numbers separated by commas (e.g., 5,3,8,2,7)",
    "selectionSort": "Enter numbers separated by commas (e.g., 5,3,8,2,7)",
    "insertionSort": "Enter numbers separated by commas (e.g., 5,3,8,2,7)",
    "mergeSort": "Enter numbers separated by commas (e.g., 5,3,8,2,7)",
    "quickSort": "Enter numbers separated by commas (e.g., 5,3,8,2,7)",
    "linearSearch": "Enter numbers separated by commas (e.g., 5,3,8,2,7)",
    "binarySearch": "Enter numbers separated by commas (e.g., 2,4,6,8,10)",
    "linkedListSort": "Enter numbers separated by commas (e.g., 5,3,8,2,7)",
    "linkedListSearch": "Enter numbers separated by commas (e.g., 5,3,8,2,7)",
    "linkedListInsert": "Enter numbers separated by commas (e.g., 5,3,8,2,7)",
    "linkedListDelete": "Enter numbers separated by commas (e.g., 5,3,8,2,7)",
    "binaryTreeTraversalPre": "Enter tree as level-order JSON array (e.g., [1,2,3,null,4,5])",
    "binaryTreeTraversalIn": "Enter tree as level-order JSON array (e.g., [1,2,3,null,4,5])",
    "binaryTreeTraversalPost": "Enter tree as level-order JSON array (e.g., [1,2,3,null,4,5])",
    "trappingWater": "Enter elevation heights separated by commas (e.g., 0,1,0,2,1,0,1,3,2,1,2,1)"
};

const algorithmSelect = document.getElementById('algorithm');
const dataInput = document.getElementById('dataInput');
const targetContainer = document.getElementById('targetContainer');
const targetInput = document.getElementById('targetInput');

// Resize input to match placeholder length
function resizeInputToPlaceholder(input){
    const length = input.placeholder.length;
    input.style.width = (length * 8 + 20) + 'px'; // 8px per char + padding
}

// Show/hide target input based on algorithm
function updateTargetInput(algo){
    if(algo === "linearSearch" || algo === "binarySearch" || algo === "linkedListSearch" 
       || algo === "linkedListInsert" || algo === "linkedListDelete"){
        targetContainer.style.display = "block";
        if(algo.includes("Search")){
            targetInput.placeholder = "Enter value to search";
        } else if(algo.includes("Insert")){
            targetInput.placeholder = "Enter value to insert";
        } else if(algo.includes("Delete")){
            targetInput.placeholder = "Enter value to delete";
        }
        resizeInputToPlaceholder(targetInput);
    } else {
        targetContainer.style.display = "none";
        targetInput.value = "";
    }
}

// Update placeholder & resize for main input
algorithmSelect.addEventListener('change', () => {
    const selectedAlgo = algorithmSelect.value;
    dataInput.placeholder = algoInputFormat[selectedAlgo] || "Enter your data";
    resizeInputToPlaceholder(dataInput);
    updateTargetInput(selectedAlgo);
});

// Initialize on page load
window.addEventListener('DOMContentLoaded', () => {
    const selectedAlgo = algorithmSelect.value;
    dataInput.placeholder = algoInputFormat[selectedAlgo] || "Enter your data";
    resizeInputToPlaceholder(dataInput);
    updateTargetInput(selectedAlgo);
});

// ------------------- Utility Functions -------------------
function sleep(ms){ return new Promise(resolve => setTimeout(resolve, ms)); }
const stepDelay = 800;

// ------------------- Draw Functions -------------------
function drawArray(arr, container, highlight1=-1, highlight2=-1){
    container.innerHTML='';
    arr.forEach((val, idx)=>{
        const barContainer=document.createElement('div');
        barContainer.style.display='inline-block';
        barContainer.style.margin='0 2px';
        barContainer.style.textAlign='center';

        const number=document.createElement('div');
        number.innerText=val;
        number.style.marginBottom='5px';
        number.style.fontWeight='bold';
        barContainer.appendChild(number);

        const bar=document.createElement('div');
        bar.classList.add('bar');
        bar.style.height=(val*20)+'px';
        bar.style.width='30px';
        bar.style.backgroundColor=(idx===highlight1||idx===highlight2)?'#ff4d4d':'#4CAF50';
        barContainer.appendChild(bar);

        container.appendChild(barContainer);
    });
}

// LinkedList drawing
function drawLinkedList(arr, container, highlight=-1){
    container.innerHTML='';
    arr.forEach((val, idx)=>{
        const node=document.createElement('div');
        node.style.display='inline-block';
        node.style.margin='0 5px';
        node.style.padding='10px 15px';
        node.style.border='2px solid #4CAF50';
        node.style.borderRadius='8px';
        node.style.backgroundColor=(idx===highlight)?'#ff4d4d':'white';
        node.style.fontWeight='bold';
        node.innerText=val;
        container.appendChild(node);
    });
}

// Graph/Tree node drawing
function drawGraphNode(node, nodeStatus) {
    const div = document.createElement('div');
    div.innerText = node.value;
    div.style.width = '40px';
    div.style.height = '40px';
    div.style.borderRadius = '50%';
    div.style.display = 'inline-block';
    div.style.lineHeight = '40px';
    div.style.textAlign = 'center';
    div.style.margin = '5px';
    div.style.color = '#fff';

    switch(nodeStatus){
        case "normal": div.style.backgroundColor = "#4CAF50"; break;
        case "active": div.style.backgroundColor = "#ff4d4d"; break;
        case "target": div.style.backgroundColor = "#2196F3"; break;
        case "neighbor": div.style.backgroundColor = "#FFC107"; break;
        case "visited": div.style.backgroundColor = "#B0BEC5"; break;
    }
    return div;
}

// ------------------- Sorting Algorithms -------------------
async function visualizeBubbleSort(arr, container){
    for(let i=0;i<arr.length;i++){
        for(let j=0;j<arr.length-i-1;j++){
            if(arr[j]>arr[j+1]) [arr[j], arr[j+1]]=[arr[j+1], arr[j]];
            drawArray(arr, container,j,j+1);
            await sleep(stepDelay);
        }
    }
}

async function visualizeSelectionSort(arr, container){
    for(let i=0;i<arr.length;i++){
        let minIdx=i;
        for(let j=i+1;j<arr.length;j++){
            if(arr[j]<arr[minIdx]) minIdx=j;
            drawArray(arr,container,i,j);
            await sleep(stepDelay);
        }
        if(minIdx!==i) [arr[i],arr[minIdx]]=[arr[minIdx],arr[i]];
        drawArray(arr,container,i,minIdx);
        await sleep(stepDelay);
    }
}

async function visualizeInsertionSort(arr, container){
    for(let i=1;i<arr.length;i++){
        let key=arr[i], j=i-1;
        while(j>=0 && arr[j]>key){
            arr[j+1]=arr[j];
            drawArray(arr,container,j,j+1);
            await sleep(stepDelay);
            j--;
        }
        arr[j+1]=key;
        drawArray(arr,container,j+1);
        await sleep(stepDelay);
    }
}

async function visualizeMergeSort(arr, container){
    async function mergeSortHelper(arr,l,r){
        if(l>=r) return;
        let m=Math.floor((l+r)/2);
        await mergeSortHelper(arr,l,m);
        await mergeSortHelper(arr,m+1,r);
        let temp=[],i=l,j=m+1;
        while(i<=m && j<=r){
            if(arr[i]<=arr[j]) temp.push(arr[i++]);
            else temp.push(arr[j++]);
        }
        while(i<=m) temp.push(arr[i++]);
        while(j<=r) temp.push(arr[j++]);
        for(let k=l;k<=r;k++){
            arr[k]=temp[k-l];
            drawArray(arr,container,l,r);
            await sleep(stepDelay);
        }
    }
    await mergeSortHelper(arr,0,arr.length-1);
}

async function visualizeQuickSort(arr, container){
    async function quickSortHelper(arr,l,r){
        if(l>=r) return;
        let pivot=arr[r], i=l;
        for(let j=l;j<r;j++){
            if(arr[j]<pivot){
                [arr[i],arr[j]]=[arr[j],arr[i]];
                i++;
            }
            drawArray(arr,container,j,r);
            await sleep(stepDelay);
        }
        [arr[i],arr[r]]=[arr[r],arr[i]];
        await quickSortHelper(arr,l,i-1);
        await quickSortHelper(arr,i+1,r);
    }
    await quickSortHelper(arr,0,arr.length-1);
}

// ------------------- Searching Algorithms -------------------
async function visualizeLinearSearch(arr, container, target){
    for(let i=0;i<arr.length;i++){
        drawArray(arr,container,i);
        await sleep(stepDelay);
        if(arr[i]===target) alert(`Found ${target} at index ${i}`);
    }
}

async function visualizeBinarySearch(arr, container, target){
    arr.sort((a,b)=>a-b);
    let l=0,r=arr.length-1;
    while(l<=r){
        let mid=Math.floor((l+r)/2);
        drawArray(arr,container,mid);
        await sleep(stepDelay);
        if(arr[mid]===target) break;
        else if(arr[mid]<target) l=mid+1;
        else r=mid-1;
    }
}

// ------------------- Linked List Algorithms -------------------
async function visualizeLinkedListInsert(arr, container, target){
    arr.push(target); // simulate inserting at end
    for(let i=0;i<arr.length;i++){
        drawLinkedList(arr,container,i);
        await sleep(stepDelay);
    }
}

async function visualizeLinkedListDelete(arr, container, target){
    const index = arr.indexOf(target);
    if(index===-1){ alert(`${target} not found!`); return; }
    arr.splice(index,1);
    for(let i=0;i<arr.length;i++){
        drawLinkedList(arr,container,i);
        await sleep(stepDelay);
    }
}

async function visualizeLinkedListSearch(arr, container, target){
    for(let i=0;i<arr.length;i++){
        drawLinkedList(arr,container,i);
        await sleep(stepDelay);
        if(arr[i]===target) alert(`Found ${target} at index ${i}`);
    }
}

async function visualizeLinkedListSort(arr, container){
    arr.sort((a,b)=>a-b);
    for(let i=0;i<arr.length;i++){
        drawLinkedList(arr,container,i);
        await sleep(stepDelay);
    }
}

// ------------------- Binary Tree Traversals -------------------
function createTreeFromLevelOrder(arr){
    if(arr.length===0 || arr[0]===null) return null;
    const root={val:arr[0],left:null,right:null};
    const queue=[root];
    let i=1;
    while(queue.length && i<arr.length){
        const node=queue.shift();
        if(arr[i]!==null){ node.left={val:arr[i],left:null,right:null}; queue.push(node.left);}
        i++;
        if(i<arr.length && arr[i]!==null){ node.right={val:arr[i],left:null,right:null}; queue.push(node.right);}
        i++;
    }
    return root;
}

async function visualizeBinaryTreeTraversal(arr, container,type){
    const root=createTreeFromLevelOrder(arr);
    const result=[];
    function pre(node){ if(!node) return; result.push(node.val); pre(node.left); pre(node.right);}
    function inOrder(node){ if(!node) return; inOrder(node.left); result.push(node.val); inOrder(node.right);}
    function post(node){ if(!node) return; post(node.left); post(node.right); result.push(node.val);}
    if(type==='pre') pre(root);
    if(type==='in') inOrder(root);
    if(type==='post') post(root);

    for(let i=0;i<result.length;i++){
        container.innerHTML=`${result.slice(0,i+1).join(' ')}`;
        await sleep(stepDelay);
    }
}

// ------------------- Visualize Button -------------------
document.getElementById('visualizeBtn').addEventListener('click', () => {
    const algo = algorithmSelect.value;
    const rawData = dataInput.value;
    const container = document.getElementById('visualizer');
    container.innerHTML='';

    let data;
    try{
        if(algo.includes("LinkedList") || algo.includes("Tree") || algo.includes("binaryTreeTraversal")){
            data = JSON.parse(rawData);
        } else {
            data = rawData.split(',').map(x=>parseInt(x.trim())).filter(x=>!isNaN(x));
        }
    } catch(e){
        container.innerHTML='Invalid data format!';
        return;
    }

    // Get target if applicable
    let target;
    if(algo === "linearSearch" || algo === "binarySearch" 
       || algo === "linkedListSearch" || algo === "linkedListInsert" || algo === "linkedListDelete"){
        target = parseInt(targetInput.value);
        if(isNaN(target)){
            container.innerHTML="Enter a valid target value!";
            return;
        }
    }

    // Call appropriate visualization
    switch(algo){
        case 'bubbleSort': visualizeBubbleSort(data, container); break;
        case 'selectionSort': visualizeSelectionSort(data, container); break;
        case 'insertionSort': visualizeInsertionSort(data, container); break;
        case 'mergeSort': visualizeMergeSort(data, container); break;
        case 'quickSort': visualizeQuickSort(data, container); break;
        case 'linearSearch': visualizeLinearSearch(data, container, target); break;
        case 'binarySearch': visualizeBinarySearch(data, container, target); break;
        case 'linkedListSort': visualizeLinkedListSort(data, container); break;
        case 'linkedListSearch': visualizeLinkedListSearch(data, container, target); break;
        case 'linkedListInsert': visualizeLinkedListInsert(data, container, target); break;
        case 'linkedListDelete': visualizeLinkedListDelete(data, container, target); break;
        case 'binaryTreeTraversalPre': visualizeBinaryTreeTraversal(data, container,'pre'); break;
        case 'binaryTreeTraversalIn': visualizeBinaryTreeTraversal(data, container,'in'); break;
        case 'binaryTreeTraversalPost': visualizeBinaryTreeTraversal(data, container,'post'); break;
        default: container.innerHTML='Algorithm not implemented yet';
    }
});
