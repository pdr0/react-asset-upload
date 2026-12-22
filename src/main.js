var React = require('react');

var h = React.createElement;

var styles = {
    parent: {
        position: 'relative'
    },
    file: {
        position: 'absolute',
        top: 0,
        left: 0,
        opacity: 0,
        width: '100%',
        zIndex: 10
    },
    text: {
        position: 'relative',
        zIndex: -1
    }
};

function FileInput(props) {
    var state = React.useState('');
    var value = state[0];
    var setValue = state[1];

    function handleChange(e) {
        setValue(e.target.value.split(/(\\|\/)/g).pop());
        if (props.onChange) {
            props.onChange(e);
        }
    }

    return h('div', { style: styles.parent },

        // Actual file input
        h('input', {
            type: 'file',
            name: props.name,
            className: props.className,
            onChange: handleChange,
            disabled: props.disabled,
            accept: props.accept,
            style: styles.file,
            id: props.id
        }),

        // Emulated file input
        h('input', {
            type: 'text',
            tabIndex: -1,
            name: props.name + '_filename',
            value: value,
            className: props.className,
            readOnly: true,
            placeholder: props.placeholder,
            disabled: props.disabled,
            style: styles.text,
            id: props.id + '_filename'
        }));
}

module.exports = FileInput;
