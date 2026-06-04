
function customeRender(reactElement,container){
    // const domelement = document.createElement(reactElement.type)
    // domelement.innerHTML = reactElement.children
    // domelement.setAttribute('href',reactElement.props.href);
    // domelement.setAttribute('target',reactElement.props.target)

    // maincontainer.appendChild(domelement)

    const felement =  document.createElement(reactElement.type);
    felement.innerHTML = reactElement.children;
    for (const prop in reactElement.props) {
        if(prop === 'children')continue;
        felement.setAttribute(prop, reactElement.props[prop]);

        
        
    }
    maincontainer.appendChild(felement)
}

const reactElement = {
    type :'a',
    props :{
        href : 'Google.com',
        target: '_blank',
    },
    children :'Click me to visit goggle'
}


const maincontainer  = document.querySelector(".root")

customeRender (reactElement,maincontainer)




