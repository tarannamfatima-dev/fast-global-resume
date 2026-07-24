import React, { useState } from 'react';
import { Container, Row, Col, Card, Button, Badge } from 'react-bootstrap';
import { DragDropContext, Droppable, Draggable } from 'react-beautiful-dnd';
import { GripVertical, Eye, EyeOff, Plus, Trash2 } from 'lucide-react';

const SECTION_TYPES = {
  summary: { label: 'Summary', icon: '📝', default: true },
  experience: { label: 'Experience', icon: '💼', default: true },
  education: { label: 'Education', icon: '🎓', default: true },
  skills: { label: 'Skills', icon: '⚡', default: true },
  certifications: { label: 'Certifications', icon: '📜', default: false },
  languages: { label: 'Languages', icon: '🌐', default: false },
  projects: { label: 'Projects', icon: '🚀', default: false },
  publications: { label: 'Publications', icon: '📝', default: false },
  awards: { label: 'Awards', icon: '🏆', default: false },
  volunteer: { label: 'Volunteer', icon: '🤝', default: false },
};

const DragDropBuilder = ({ sections, setSections, onSectionToggle }) => {
  const handleDragEnd = (result) => {
    if (!result.destination) return;
    const items = Array.from(sections);
    const [reorderedItem] = items.splice(result.source.index, 1);
    items.splice(result.destination.index, 0, reorderedItem);
    setSections(items);
  };

  const handleAddSection = (type) => {
    if (!sections.find(s => s.type === type)) {
      setSections([...sections, { type, visible: true }]);
    }
  };

  return (
    <div className="bg-light p-3 rounded">
      {/* Available Sections */}
      <div className="mb-3">
        <small className="text-muted">Add sections</small>
        <div className="d-flex flex-wrap gap-1 mt-1">
          {Object.entries(SECTION_TYPES).map(([type, { label, icon }]) => (
            <Button
              key={type}
              size="sm"
              variant="outline-secondary"
              className="d-flex align-items-center gap-1"
              onClick={() => handleAddSection(type)}
              disabled={sections.find(s => s.type === type)}
            >
              <span>{icon}</span> {label}
            </Button>
          ))}
        </div>
      </div>

      <DragDropContext onDragEnd={handleDragEnd}>
        <Droppable droppableId="sections">
          {(provided) => (
            <div {...provided.droppableProps} ref={provided.innerRef}>
              {sections.map((section, index) => {
                const info = SECTION_TYPES[section.type];
                return (
                  <Draggable key={section.type} draggableId={section.type} index={index}>
                    {(provided) => (
                      <div
                        ref={provided.innerRef}
                        {...provided.draggableProps}
                        className="bg-white border rounded mb-2 p-2 d-flex align-items-center justify-content-between"
                      >
                        <div className="d-flex align-items-center gap-2">
                          <div {...provided.dragHandleProps}>
                            <GripVertical size={16} className="text-muted" />
                          </div>
                          <span>{info?.icon}</span>
                          <span className="fw-medium">{info?.label}</span>
                          {section.visible ? (
                            <Badge bg="primary" className="ms-1">Visible</Badge>
                          ) : (
                            <Badge bg="secondary" className="ms-1">Hidden</Badge>
                          )}
                        </div>
                        <div className="d-flex gap-1">
                          <Button
                            size="sm"
                            variant={section.visible ? 'outline-secondary' : 'outline-primary'}
                            onClick={() => onSectionToggle(section.type)}
                          >
                            {section.visible ? <EyeOff size={14} /> : <Eye size={14} />}
                          </Button>
                          <Button
                            size="sm"
                            variant="outline-danger"
                            onClick={() => setSections(sections.filter(s => s.type !== section.type))}
                          >
                            <Trash2 size={14} />
                          </Button>
                        </div>
                      </div>
                    )}
                  </Draggable>
                );
              })}
              {provided.placeholder}
            </div>
          )}
        </Droppable>
      </DragDropContext>
    </div>
  );
};

export default DragDropBuilder;