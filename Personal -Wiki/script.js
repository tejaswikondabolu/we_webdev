document.addEventListener("DOMContentLoaded", function () {
    function createTocListItem(href, linkText) {
        let tocItemElem = document.createElement("li");
        let anchorElem = document.createElement("a");
        anchorElem.href = href;
        anchorElem.innerText = linkText;
        tocItemElem.appendChild(anchorElem);
        return tocItemElem;
    }

    function generateTOC() {
        const tocList = document.getElementById("toc-list");
        const headings = document.querySelectorAll("article h1, article h2, article h3");
        let currentH1 = null;
        let currentH2 = null; 

        headings.forEach(heading => {
            const headingLevel = parseInt(heading.tagName.charAt(1));
            const href = '#${heading.id}';
            let tocItem = createTocListItem(href, heading.innerText);

            if (headingLevel === 1) {
    
                tocList.appendChild(tocItem);
                currentH1 = tocItem; // Set current h1
                currentH2 = null; // Reset current h2
            } else if (headingLevel === 2) {
                if (currentH1) {
                    let subList = currentH1.querySelector('ul');
                    if (!subList) {
                        subList = document.createElement('ul');
                        currentH1.appendChild(subList);
                    }
                    subList.appendChild(tocItem);
                    currentH2 = tocItem;
                }
            } else if (headingLevel === 3) {
                if (currentH2) {
                    let subList = currentH2.querySelector('ul');
                    if (!subList) {
                        subList = document.createElement('ul');
                        currentH2.appendChild(subList);
                    }
                    subList.appendChild(tocItem);
                }
            }
        });
    }
s
    function toggleCollapse(heading) {
        let content = heading.nextElementSibling;
        if (content) {
            content.style.display = content.style.display === "none" ? "block" : "none";
        }
    }

    function makeCollapsible(heading) {
        heading.addEventListener("click", () => toggleCollapse(heading));
    }

    generateTOC();
    document.querySelectorAll("article h1, article h2, article h3").forEach(makeCollapsible);
});