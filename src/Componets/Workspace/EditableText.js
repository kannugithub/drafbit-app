import React, { useState, useEffect } from "react";

const EditableText = ({ editTextHandleChange, editText, init, name }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editedText, setEditedText] = useState("");

  useEffect(() => {
    // Update the edited text when the editText prop changes
    setEditedText(editText);
  }, [editText]);

  const handleDoubleClick = () => {
    setIsEditing(true);
  };

  const handleBlur = () => {
    setIsEditing(false);
    // Update the parent component's state with the edited text
    editTextHandleChange({
      target: { name, value: editedText }, // Use name and editedText here
    });
  };

  const handleChange = (event) => {
    setEditedText(event.target.value); // Update the editedText state
  };

  return (
    <div onDoubleClick={handleDoubleClick}>
      {isEditing ? (
        <input
          type="text"
          value={editedText}
          onChange={handleChange}
          onBlur={handleBlur}
          className="editable_text"
          name={name} // Use the name prop here
        />
      ) : (
        <span>{editedText || init}</span>
      )}
    </div>
  );
};

export default EditableText;
