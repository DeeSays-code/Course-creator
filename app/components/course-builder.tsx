'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  DragEndEvent,
  DragOverlay,
  DragStartEvent,
} from '@dnd-kit/core';
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
  useSortable,
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import {
  GripVertical,
  X,
  Plus,
  PlayCircle,
  FileText,
  FileCheck,
  ChevronLeft,
  ChevronRight,
  Search,
  MoreVertical,
  Trash2,
  Edit2,
  Sparkles,
} from 'lucide-react';
import { Course, Module, ContentItem } from '../lib/types';
import { contentLibrary } from '../lib/demo-data';

interface CourseBuilderProps {
  courseData: Course;
  onUpdateCourse: (updates: Partial<Course>) => void;
  onContinue: () => void;
  onBack: () => void;
}

export default function CourseBuilder({
  courseData,
  onUpdateCourse,
  onContinue,
  onBack,
}: CourseBuilderProps) {
  const [modules, setModules] = useState<Module[]>(courseData.modules);
  const [title, setTitle] = useState(courseData.title);
  const [welcomeMessage, setWelcomeMessage] = useState(courseData.welcomeMessage);
  const [showAddContentModal, setShowAddContentModal] = useState(false);
  const [currentModuleId, setCurrentModuleId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterType, setFilterType] = useState<'all' | 'video' | 'document' | 'template'>('all');
  const [activeId, setActiveId] = useState<string | null>(null);
  const [editingModuleId, setEditingModuleId] = useState<string | null>(null);
  const [editingTitle, setEditingTitle] = useState('');

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  const getContentById = (id: string): ContentItem | undefined => {
    return contentLibrary.find((item) => item.id === id);
  };

  const getIcon = (type: string) => {
    switch (type) {
      case 'video':
        return PlayCircle;
      case 'document':
        return FileText;
      case 'template':
      case 'tool':
        return FileCheck;
      default:
        return FileText;
    }
  };

  const handleDragStart = (event: DragStartEvent) => {
    setActiveId(event.active.id as string);
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    setActiveId(null);

    if (!over || active.id === over.id) return;

    if (active.id.toString().startsWith('module-') && over.id.toString().startsWith('module-')) {
      const oldIndex = modules.findIndex((m) => m.id === active.id);
      const newIndex = modules.findIndex((m) => m.id === over.id);

      if (oldIndex !== -1 && newIndex !== -1) {
        const newModules = arrayMove(modules, oldIndex, newIndex);
        setModules(newModules);
        updateCourse({ modules: newModules });
      }
      return;
    }

    const activeContentId = active.id as string;
    const overContentId = over.id as string;

    const sourceModule = modules.find((m) =>
      m.contentIds.includes(activeContentId)
    );
    const destModule = modules.find((m) =>
      m.contentIds.includes(overContentId) || m.id === overContentId
    );

    if (!sourceModule || !destModule) return;

    const newModules = modules.map((module) => {
      if (module.id === sourceModule.id && module.id === destModule.id) {
        const oldIndex = module.contentIds.indexOf(activeContentId);
        const newIndex = module.contentIds.indexOf(overContentId);
        return {
          ...module,
          contentIds: arrayMove(module.contentIds, oldIndex, newIndex),
        };
      }

      if (module.id === sourceModule.id) {
        return {
          ...module,
          contentIds: module.contentIds.filter((id) => id !== activeContentId),
        };
      }

      if (module.id === destModule.id) {
        const insertIndex = module.contentIds.indexOf(overContentId);
        const newContentIds = [...module.contentIds];
        newContentIds.splice(insertIndex + 1, 0, activeContentId);
        return {
          ...module,
          contentIds: newContentIds,
        };
      }

      return module;
    });

    setModules(newModules);
    updateCourse({ modules: newModules });
  };

  const updateCourse = (updates: Partial<Course>) => {
    onUpdateCourse(updates);
  };

  const handleTitleChange = (newTitle: string) => {
    setTitle(newTitle);
    updateCourse({ title: newTitle });
  };

  const handleWelcomeChange = (newMessage: string) => {
    setWelcomeMessage(newMessage);
    updateCourse({ welcomeMessage: newMessage });
  };

  const handleRemoveContent = (moduleId: string, contentId: string) => {
    const newModules = modules.map((module) => {
      if (module.id === moduleId) {
        if (module.contentIds.length <= 1) {
          alert('Cannot remove the last item from a module');
          return module;
        }
        return {
          ...module,
          contentIds: module.contentIds.filter((id) => id !== contentId),
        };
      }
      return module;
    });
    setModules(newModules);
    updateCourse({ modules: newModules });
  };

  const handleAddContent = (contentId: string) => {
    if (!currentModuleId) return;

    const newModules = modules.map((module) => {
      if (module.id === currentModuleId) {
        return {
          ...module,
          contentIds: [...module.contentIds, contentId],
        };
      }
      return module;
    });

    setModules(newModules);
    updateCourse({ modules: newModules });
  };

  const handleAddModule = () => {
    const newModule: Module = {
      id: `m${modules.length + 1}`,
      title: `New Module ${modules.length + 1}`,
      contentIds: ['c1'],
    };
    const newModules = [...modules, newModule];
    setModules(newModules);
    updateCourse({ modules: newModules });
  };

  const handleDeleteModule = (moduleId: string) => {
    if (modules.length <= 1) {
      alert('Cannot delete the last module');
      return;
    }
    const newModules = modules.filter((m) => m.id !== moduleId);
    setModules(newModules);
    updateCourse({ modules: newModules });
  };

  const handleEditModuleTitle = (moduleId: string, newTitle: string) => {
    const newModules = modules.map((m) =>
      m.id === moduleId ? { ...m, title: newTitle } : m
    );
    setModules(newModules);
    updateCourse({ modules: newModules });
    setEditingModuleId(null);
  };

  const filteredContent = contentLibrary.filter((item) => {
    const matchesSearch = item.title.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilter = filterType === 'all' || item.type === filterType;
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="min-h-screen py-8 px-6 md:px-16 relative overflow-hidden bg-black">
      {/* Grain texture */}
      <div
        className="absolute inset-0 opacity-[0.15] mix-blend-soft-light pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' /%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' /%3E%3C/svg%3E")`,
        }}
      />

      {/* Morphing geometric shapes */}
      <div className="absolute inset-0 overflow-hidden opacity-40">
        {Array.from({ length: 12 }).map((_, i) => {
          const size = 60 + (i % 4) * 30;
          const delay = i * 0.6;
          return (
            <motion.div
              key={i}
              initial={{
                x: Math.random() * 100 + '%',
                y: Math.random() * 100 + '%',
                rotate: 0,
                scale: 0
              }}
              animate={{
                rotate: [0, 180, 360],
                scale: [0.8, 1.2, 0.8],
                opacity: [0.2, 0.5, 0.2],
              }}
              transition={{
                duration: 8 + (i % 3) * 2,
                delay,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className="absolute rounded-lg border border-white/10"
              style={{
                width: size,
                height: size,
                background: i % 3 === 0
                  ? 'linear-gradient(135deg, rgba(168, 85, 247, 0.1), transparent)'
                  : i % 3 === 1
                  ? 'linear-gradient(135deg, rgba(59, 130, 246, 0.1), transparent)'
                  : 'linear-gradient(135deg, rgba(255, 255, 255, 0.05), transparent)',
              }}
            />
          );
        })}
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header - left aligned */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12 max-w-3xl"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-accent-500/30 bg-accent-500/10 backdrop-blur-xl mb-6">
            <motion.div
              animate={{ rotate: [0, 360] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
              className="w-2 h-2 rounded-full bg-accent-400"
            />
            <span className="text-xs text-accent-300 font-medium">Course Builder</span>
          </div>

          <h1 className="text-[clamp(2.5rem,6vw,4.5rem)] font-bold leading-[0.95] text-white mb-4">
            Build your
            <br />
            <motion.span
              animate={{
                backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
              }}
              transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
              className="inline-block bg-gradient-to-r from-accent-300 via-white to-accent-300 bg-clip-text text-transparent"
              style={{ backgroundSize: '200% 100%' }}
            >
              course
            </motion.span>
          </h1>
          <p className="text-lg text-white/60">Drag, edit, and customize your learning path</p>
        </motion.div>

        {/* Course Details Grid */}
        <div className="grid lg:grid-cols-2 gap-6 mb-12">
          {/* Editable Course Title */}
          <div className="bg-white/5 backdrop-blur-xl rounded-2xl p-6 border border-white/10">
            <label className="block text-xs font-bold text-white/50 mb-3 uppercase tracking-wider">
              Course Title
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => handleTitleChange(e.target.value)}
              className="w-full text-2xl font-bold text-white bg-transparent border-2 border-transparent hover:border-white/20 focus:border-accent-500/50 rounded-xl px-3 py-2 transition-all outline-none placeholder-white/30"
              placeholder="Enter course title..."
            />
          </div>

          {/* Editable Welcome Message */}
          <div className="bg-white/5 backdrop-blur-xl rounded-2xl p-6 border border-white/10">
            <label className="block text-xs font-bold text-white/50 mb-3 uppercase tracking-wider">
              Welcome Message
            </label>
            <textarea
              value={welcomeMessage}
              onChange={(e) => handleWelcomeChange(e.target.value)}
              rows={3}
              className="w-full text-white/90 leading-relaxed bg-transparent border-2 border-transparent hover:border-white/20 focus:border-accent-500/50 rounded-xl px-3 py-2 transition-all outline-none resize-none placeholder-white/30"
              placeholder="Write a personalized welcome message..."
            />
          </div>
        </div>

        {/* Modules */}
        <DndContext
          sensors={sensors}
          collisionDetection={closestCenter}
          onDragStart={handleDragStart}
          onDragEnd={handleDragEnd}
        >
          <div className="space-y-6 mb-8">
            <SortableContext
              items={modules.map((m) => m.id)}
              strategy={verticalListSortingStrategy}
            >
              {modules.map((module, moduleIndex) => (
                <ModuleCard
                  key={module.id}
                  module={module}
                  moduleIndex={moduleIndex}
                  getContentById={getContentById}
                  getIcon={getIcon}
                  onRemoveContent={handleRemoveContent}
                  onOpenAddContent={(moduleId) => {
                    setCurrentModuleId(moduleId);
                    setShowAddContentModal(true);
                  }}
                  onDeleteModule={handleDeleteModule}
                  editingModuleId={editingModuleId}
                  editingTitle={editingTitle}
                  setEditingModuleId={setEditingModuleId}
                  setEditingTitle={setEditingTitle}
                  onEditModuleTitle={handleEditModuleTitle}
                />
              ))}
            </SortableContext>
          </div>

          <DragOverlay>
            {activeId ? (
              <div className="opacity-70">
                {activeId.startsWith('module-') ? (
                  <div className="bg-white/10 backdrop-blur-xl rounded-2xl p-6 shadow-2xl border border-white/20">
                    <p className="font-semibold text-white">Moving module...</p>
                  </div>
                ) : (
                  <div className="bg-white/10 backdrop-blur-xl rounded-xl p-4 shadow-2xl border border-white/20">
                    <p className="text-sm text-white">Moving content...</p>
                  </div>
                )}
              </div>
            ) : null}
          </DragOverlay>
        </DndContext>

        {/* Add Module Button */}
        <motion.button
          onClick={handleAddModule}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="w-full py-6 border-2 border-dashed border-white/20 rounded-2xl text-white/70 hover:border-accent-500/50 hover:text-accent-300 hover:bg-white/5 transition-all flex items-center justify-center gap-3 backdrop-blur-sm group"
        >
          <Plus size={24} className="group-hover:rotate-90 transition-transform duration-300" />
          <span className="font-semibold text-lg">Add Module</span>
        </motion.button>

        {/* Navigation Footer */}
        <div className="flex items-center justify-between mt-16 pt-8 border-t border-white/10">
          <button
            onClick={onBack}
            className="flex items-center gap-2 px-6 py-3 text-white/70 hover:text-white transition-colors"
          >
            <ChevronLeft size={20} />
            <span className="font-medium">Back</span>
          </button>
          <button
            onClick={() => {
              updateCourse({ modules, title, welcomeMessage });
              onContinue();
            }}
            className="flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-accent-500 to-accent-600 text-white rounded-xl font-bold hover:from-accent-600 hover:to-accent-700 shadow-2xl hover:shadow-accent-500/50 transition-all"
          >
            <span>Continue to Settings</span>
            <ChevronRight size={20} />
          </button>
        </div>
      </div>

      {/* Add Content Modal */}
      <AddContentModal
        isOpen={showAddContentModal}
        onClose={() => setShowAddContentModal(false)}
        content={filteredContent}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        filterType={filterType}
        setFilterType={setFilterType}
        onAddContent={handleAddContent}
        getIcon={getIcon}
      />
    </div>
  );
}

// Premium Module Card
function ModuleCard({
  module,
  moduleIndex,
  getContentById,
  getIcon,
  onRemoveContent,
  onOpenAddContent,
  onDeleteModule,
  editingModuleId,
  editingTitle,
  setEditingModuleId,
  setEditingTitle,
  onEditModuleTitle,
}: any) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: module.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.3 : 1,
  };

  const [showMenu, setShowMenu] = useState(false);

  return (
    <motion.div
      ref={setNodeRef}
      style={style}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: moduleIndex * 0.05 }}
      className="bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10 overflow-hidden hover:border-white/20 transition-all"
    >
      {/* Module Header */}
      <div className="bg-black/40 px-6 py-4 border-b border-white/20">
        <div className="flex items-center gap-4">
          <input
            type="text"
            value={module.title}
            onChange={(e) => onEditModuleTitle(module.id, e.target.value)}
            className="flex-1 text-lg font-semibold text-white bg-transparent border-2 border-transparent hover:border-white/20 focus:border-accent-500/50 rounded-lg px-3 py-2 transition-all outline-none"
            placeholder="Enter module title..."
          />
          <span className="px-3 py-1 bg-white/10 rounded-full text-sm text-white/70">
            {module.contentIds.length} items
          </span>
        </div>
      </div>

      {/* Content Items */}
      <div className="p-5 space-y-2">
        <SortableContext
          items={module.contentIds}
          strategy={verticalListSortingStrategy}
        >
          {module.contentIds.map((contentId) => {
            const content = getContentById(contentId);
            if (!content) return null;

            return (
              <ContentItemCard
                key={contentId}
                content={content}
                moduleId={module.id}
                getIcon={getIcon}
                onRemove={onRemoveContent}
              />
            );
          })}
        </SortableContext>

        {/* Add Content Button */}
        <button
          onClick={() => onOpenAddContent(module.id)}
          className="w-full py-3 border border-dashed border-white/20 rounded-xl text-white/60 hover:border-accent-500/50 hover:text-accent-300 hover:bg-white/5 transition-all flex items-center justify-center gap-2 text-sm font-medium group"
        >
          <Plus size={16} className="group-hover:rotate-90 transition-transform duration-300" />
          <span>Add Content</span>
        </button>
      </div>
    </motion.div>
  );
}

// Premium Content Item Card
function ContentItemCard({ content, moduleId, getIcon, onRemove }: any) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: content.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.3 : 1,
  };

  const Icon = getIcon(content.type);

  return (
    <motion.div
      ref={setNodeRef}
      style={style}
      layout
      className="bg-white/5 backdrop-blur-sm rounded-xl p-4 flex items-center gap-3 hover:bg-white/10 border border-white/0 hover:border-white/10 transition-all group"
    >
      <button
        {...attributes}
        {...listeners}
        className="cursor-grab active:cursor-grabbing text-white/30 hover:text-white/60 transition-colors p-1"
      >
        <GripVertical size={18} />
      </button>
      <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-gradient-to-br from-accent-500/20 to-accent-600/20 flex items-center justify-center border border-accent-500/20">
        <Icon size={18} className="text-accent-300" />
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-semibold text-white truncate">
          {content.title}
        </p>
        {content.duration && (
          <p className="text-xs text-white/50">{content.duration}</p>
        )}
      </div>
      <button
        onClick={() => onRemove(moduleId, content.id)}
        className="opacity-0 group-hover:opacity-100 p-2 hover:bg-red-500/20 rounded-lg transition-all"
      >
        <X size={16} className="text-red-400" />
      </button>
    </motion.div>
  );
}

// Dark themed Add Content Modal
function AddContentModal({
  isOpen,
  onClose,
  content,
  searchQuery,
  setSearchQuery,
  filterType,
  setFilterType,
  onAddContent,
  getIcon,
}: any) {
  if (!isOpen) return null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center p-6 z-50"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.95, opacity: 0 }}
        onClick={(e) => e.stopPropagation()}
        className="bg-primary-900/95 backdrop-blur-xl rounded-3xl shadow-2xl max-w-2xl w-full max-h-[80vh] flex flex-col border border-white/20"
      >
        {/* Modal Header */}
        <div className="px-6 py-5 border-b border-white/10 flex items-center justify-between">
          <h2 className="text-2xl font-bold text-white">Add Content</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-white/10 rounded-xl transition-colors"
          >
            <X size={24} className="text-white/60" />
          </button>
        </div>

        {/* Search and Filters */}
        <div className="px-6 py-5 border-b border-white/10 space-y-4">
          <div className="relative">
            <Search
              size={20}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40"
            />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search content..."
              className="w-full pl-12 pr-4 py-3 bg-white/5 border-2 border-white/10 rounded-xl focus:border-accent-500/50 outline-none text-white placeholder-white/40 transition-all"
            />
          </div>

          <div className="flex gap-2">
            {(['all', 'video', 'document', 'template'] as const).map((type) => (
              <button
                key={type}
                onClick={() => setFilterType(type)}
                className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                  filterType === type
                    ? 'bg-accent-500 text-white shadow-lg shadow-accent-500/30'
                    : 'bg-white/5 text-white/70 hover:bg-white/10'
                }`}
              >
                {type.charAt(0).toUpperCase() + type.slice(1)}
              </button>
            ))}
          </div>
        </div>

        {/* Content List */}
        <div className="flex-1 overflow-y-auto p-6 space-y-2">
          {content.map((item: ContentItem) => {
            const Icon = getIcon(item.type);

            return (
              <div
                key={item.id}
                className="flex items-center gap-3 p-4 bg-white/5 backdrop-blur-sm rounded-xl hover:bg-white/10 border border-white/0 hover:border-white/10 transition-all"
              >
                <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-gradient-to-br from-accent-500/20 to-accent-600/20 flex items-center justify-center border border-accent-500/20">
                  <Icon size={20} className="text-accent-300" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-white">
                    {item.title}
                  </p>
                  {item.duration && (
                    <p className="text-xs text-white/50">{item.duration}</p>
                  )}
                </div>
                <button
                  onClick={() => onAddContent(item.id)}
                  className="px-5 py-2 bg-accent-500 text-white rounded-xl text-sm font-semibold hover:bg-accent-600 shadow-lg shadow-accent-500/30 transition-all"
                >
                  Add
                </button>
              </div>
            );
          })}
        </div>
      </motion.div>
    </motion.div>
  );
}
