const ATTRIBUTE_RAINBOW = 'rainbow';
const ATTRIBUTE_EXPANDABLE = 'expandable';

export const h = (type, attributes, ...args) => {
    const children = args?.length ? args : null;
    return { type, attributes, children };
}

export const render = (node) => {
    if (typeof node === 'string') {
        return document.createTextNode(node);
    }

    const ATTRIBUTES_HANDLER_MAP = {
        ATTRIBUTE_RAINBOW: handleRainbowAttribute,
        ATTRIBUTE_EXPANDABLE: handleExpandableAttribute
    }

    const handleExpandableAttribute = (key) => {
        if (key === ATTRIBUTE_EXPANDABLE) {
            return;
        }
    }

    const handleRainbowAttribute = (key) => {
         if (key === ATTRIBUTE_RAINBOW) {
            const { colors, direction } = node.attributes[key] || {};

            if (!colors?.length) {
                return;
            }

            el.setAttribute(
                'style', `background-image: ${direction}-gradient(${colors.join(',')})`
            );

            return;
        }
    }

    const setAttributes = (key) => {
        if (key === 'className') {
            el.setAttribute('class', node.attributes[key]);

            return;
        }

        const handler = ATTRIBUTES_HANDLER_MAP[key];

        if (handler) {
            handler(key);

            return;
        }

        el.setAttribute(key, node.attributes[key]);
    }

    const el = document.createElement(node.type);
    Object.keys(node.attributes || {}).forEach((key) => setAttributes(key));

    node.children.map((child) => render(child)).forEach((child) => el.appendChild(child));

    return el;
}