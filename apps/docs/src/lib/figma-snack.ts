const SNACK = { fileKey: 'aNPU3MHwRJiEwbk5F82zux', fileName: 'Snack-Ui-Kit-variables' } as const;
const DND_MATERIAL = {
  fileKey: 'igtc3K870pv7ao4Sa2h3lM',
  fileName: 'FF-8802--DnD-material-',
} as const;
const LIST_STATES = {
  fileKey: 'BnDZww7tvszWBemlYQS1Pg',
  fileName: 'Sostoyaniya-dlya-list--tab--toggles--FF-8135-',
} as const;

export const SNACK_FIGMA_NODES = {
  accordion: { ...SNACK, nodeId: '6045-114' }, // accordion → accordion
  chips: {
    _: { ...SNACK, nodeId: '28137-1776436' }, // chips → chips - Matrix (canvas)
    'chip-assist': { ...SNACK, nodeId: '6437-16196' }, // chips/chip-assist → ChipAssist
    'chip-toggle': { ...SNACK, nodeId: '6424-65754' }, // chips/chip-toggle → chipToggles
    'chip-choice': { ...SNACK, nodeId: '6388-14835' }, // chips/chip-choice → chipChoiceSingle (legacy alias)
    'chip-choice-single': { ...SNACK, nodeId: '6388-14835' }, // chips/chip-choice-single → chipChoiceSingle
    'chip-choice-multiple': { ...SNACK, nodeId: '6458-14139' }, // chips/chip-choice-multiple → chipChoiceMultiple
    'chip-choice-date': { ...SNACK, nodeId: '6458-14855' }, // chips/chip-choice-date → chipChoiceDate
    'chip-choice-date-range': { ...SNACK, nodeId: '6437-64484' }, // chips/chip-choice-date-range → chipChoiceDateRange
    'chip-choice-time': { ...SNACK, nodeId: '6437-97451' }, // chips/chip-choice-time → chipChoiceTime
    'chip-choice-custom': { ...SNACK, nodeId: '6388-14835' }, // chips/chip-choice-custom → chips Matrix (no dedicated custom node)
    'chip-choice-row': { ...SNACK, nodeId: '6446-4036' }, // chips/chip-choice-row → chipChoiceRow
  },
  alert: { ...SNACK, nodeId: '3222-166' }, // alert → alert
  attachment: {
    _: { ...SNACK, nodeId: '5778-49181' },
    'attachment-square': { ...SNACK, nodeId: '5781-59628' },
  }, // attachment → attachment + attachmentSquare
  avatar: { ...SNACK, nodeId: '3910-70' }, // avatar → avatar
  block: { ...SNACK, nodeId: '10940-24646' }, // block → block
  'bottom-sheet': { ...SNACK, nodeId: '12833-171561' }, // bottom-sheet → bottomSheet
  breadcrumbs: { ...SNACK, nodeId: '7422-10279' }, // breadcrumbs → breadcrumbs
  button: { ...SNACK, nodeId: '2507-25203' }, // button → button
  'button-combo': { ...SNACK, nodeId: '7883-13864' }, // button-combo → buttonCombo
  card: { ...SNACK, nodeId: '5044-22704' }, // card → card
  calendar: {
    _: { ...SNACK, nodeId: '3839-193281' }, // calendar → calendar
    item: { ...SNACK, nodeId: '3722-10703' }, // calendar → itemCalendar
    timePicker: { ...SNACK, nodeId: '23720-17915' }, // calendar → timePicker
    timePickerDrum: { ...SNACK, nodeId: '12303-72025' }, // calendar → timePickerDrum
    timePickerDropdown: { ...SNACK, nodeId: '23720-29347' }, // calendar → timePickerDropdown
    calendarDropdown: { ...SNACK, nodeId: '19439-215955' }, // calendar → calendarDropdown
  },
  carousel: { ...SNACK, nodeId: '5307-114' }, // carousel → carousel
  'code-editor': { ...SNACK, nodeId: '7574-16699' }, // codeEditor — primary view
  'color-picker': { ...SNACK, nodeId: '5664-155346' }, // color-picker → colorPicker
  counter: { ...SNACK, nodeId: '2088-10548' }, // counter → counter
  divider: { ...SNACK, nodeId: '2932-6308' }, // divider → divider
  'drag-and-drop': {
    _: { ...DND_MATERIAL, nodeId: '42950-835' }, // drag-and-drop → drag&drop (секция материала)
    'drag-preview': { ...DND_MATERIAL, nodeId: '42813-6265' }, // drag-and-drop/drag-preview → backgroundDragged
    'drop-indicator': { ...DND_MATERIAL, nodeId: '42950-836' }, // drag-and-drop/drop-indicator → lineDragged
    'drop-target': { ...DND_MATERIAL, nodeId: '42950-996' }, // drag-and-drop/drop-target → dragDropzone
  },
  drawer: { ...SNACK, nodeId: '2438-94227' }, // drawer → drawer
  dropdown: { ...SNACK, nodeId: '2254-442' }, // dropdown → dropdown
  dropzone: { ...SNACK, nodeId: '4971-205' }, // dropzone → dropzone
  fields: {
    _: { ...SNACK, nodeId: '3059-4284' }, // fields → fields (umbrella)
    'field-combo': { ...SNACK, nodeId: '3119-6096' }, // fields/field-combo → fieldCombo
    'field-text': { ...SNACK, nodeId: '37598-87220' }, // fields/field-text → fieldText
    'field-textarea': { ...SNACK, nodeId: '3299-13122' }, // fields/field-textarea → fieldTextArea
    'field-secure': { ...SNACK, nodeId: '3434-192001' }, // fields/field-secure → fieldSecure
    'field-stepper': { ...SNACK, nodeId: '3438-222637' }, // fields/field-stepper → fieldStepper
    'field-slider': { ...SNACK, nodeId: '3486-19477' }, // fields/field-slider → fieldSlider
    'field-select': { ...SNACK, nodeId: '5824-192430' }, // fields/field-select → fieldSelect
    'field-date': { ...SNACK, nodeId: '3755-87731' }, // fields/field-date → fieldDate
    'field-color': { ...SNACK, nodeId: '5597-23777' }, // fields/field-color → fieldSelectColor
    'field-time': { ...SNACK, nodeId: '5597-32852' }, // fields/field-time → fieldTime
  },
  'field-decorator': { ...SNACK, nodeId: '35054:143' }, // field-decorator → fieldDecorator
  'hot-spot': { ...SNACK, nodeId: '8965-552893' }, // hot-spot → hotSpot
  'icon-predefined': { ...SNACK, nodeId: '5237-157234' }, // icon-predefined → iconPredefined
  'info-block': { ...SNACK, nodeId: '5828-3470' }, // info-block → infoBlock
  link: { ...SNACK, nodeId: '6913-5372' }, // link → link
  list: {
    _: { ...LIST_STATES, nodeId: '2663-475758' }, // list → list
    item: { ...LIST_STATES, nodeId: '2940-5717' }, // list/item → ListItem
    'item-group': { ...LIST_STATES, nodeId: '2945-7297' }, // list/item-group → ListItemGroup
    'item-search': { ...LIST_STATES, nodeId: '13022-546' }, // list/item-search → ListItemSearch
  },
  loader: { ...SNACK, nodeId: '2918-21302' }, // loader → loader
  markdown: {
    _: { ...SNACK, nodeId: '9201-2412' }, // markdown → canvas
    editor: { ...SNACK, nodeId: '9271-51617' }, // markdown/editor → markdownEditor
    'syntax-example': { ...SNACK, nodeId: '9271-55434' }, // markdown/syntax-example → syntaxExample
  },
  modal: { ...SNACK, nodeId: '2291-117' }, // modal → modal
  pagination: { ...SNACK, nodeId: '4896-67' }, // pagination → pagination
  popover: { ...SNACK, nodeId: '2250-4278' }, // popover → popover
  'progress-bar': { ...SNACK, nodeId: '5823-2893' }, // progress-bar → progressBar
  'promo-tag': { ...SNACK, nodeId: '4132-10359' }, // promo-tag → promoTag
  rating: { ...SNACK, nodeId: '7725-1502' }, // rating → rating
  scroll: { ...SNACK, nodeId: '2311-3857' }, // scroll → scroll
  search: { ...SNACK, nodeId: '6313-114' }, // search → search
  'segment-control': {
    _: { ...SNACK, nodeId: '3311-74' }, // segment-control → segmentControl
    segment: { ...SNACK, nodeId: '5870-2870' }, // segment-control/segment → Segment
  },
  skeleton: { ...SNACK, nodeId: '2750-77960' }, // skeleton → skeleton
  slider: { ...SNACK, nodeId: '3457-121' }, // slider → slider
  status: { ...SNACK, nodeId: '3489-70' }, // status → status
  stepper: {
    _: { ...SNACK, nodeId: '7499-214' }, // stepper → stepper
    step: { ...SNACK, nodeId: '7502-225' }, // stepper/step → Step
    example: { ...SNACK, nodeId: '11487-86709' }, // stepper/example → StepperExample
  },
  table: {
    _: { ...SNACK, nodeId: '19012-223476' }, // table → component set (content × asCard)
    canvas: { ...SNACK, nodeId: '7164-114' }, // table → canvas page
    'private-elements': { ...SNACK, nodeId: '7184-521' }, // tableLine, tableCell, tableHead, sorting, …
    'property-matrix': { ...SNACK, nodeId: '17238-40336' }, // ComponentTable - Property Matrix
    'column-settings-bottom-sheet': { ...SNACK, nodeId: '22607-108364' },
    card: { ...SNACK, nodeId: '25274-100876' }, // table/card → card view
    examples: { ...SNACK, nodeId: '11487-110626' },
  },
  tabs: { ...SNACK, nodeId: '8671-2412' }, // tabs → tabs
  tag: { ...SNACK, nodeId: '3733-11265' }, // tag → tag
  toolbar: {
    _: { ...SNACK, nodeId: '7231-2277' }, // toolbar → canvas toolbar
    'mobile-bulk-bottom-sheet': { ...SNACK, nodeId: '7788-21915' }, // toolbar → bulkActionsBottomSheet
    'mobile-more-bulk-bottom-sheet': { ...SNACK, nodeId: '7546-10980' }, // toolbar → moreBulkActionsDropdownAsBottomSheet
  },
  timeline: { ...SNACK, nodeId: '8658-114' }, // timeline → timeline
  toaster: {
    _: { ...SNACK, nodeId: '6847-810' }, // toaster → canvas
    'system-event': { ...SNACK, nodeId: '7072-478' }, // toaster/system-event → toastSystemEvent
    'user-action': { ...SNACK, nodeId: '7084-541' }, // toaster/user-action → toastUserAction
    upload: { ...SNACK, nodeId: '7871-514005' }, // toaster/upload → toastUpload
  },
  toggles: {
    _: { ...SNACK, nodeId: '2815-30903' }, // toggles → toggle
    checkbox: { ...SNACK, nodeId: '2834-25233' }, // toggles/checkbox → Checkbox
    radio: { ...SNACK, nodeId: '7587-163964' }, // toggles/radio → Radio
    switch: { ...SNACK, nodeId: '2834-25184' }, // toggles/switch → Switch
    favourite: { ...SNACK, nodeId: '2834-25294' }, // toggles/favourite → Favourite
  },
  tooltip: { ...SNACK, nodeId: '2254-443' }, // tooltip → tooltip
  tree: { ...SNACK, nodeId: '6457-5611' }, // tree → tree
  materials: { ...SNACK, nodeId: '2014-81002' }, // materials → material
  typography: { ...SNACK, nodeId: '2461-23501' }, // typography → variables & styles
} as const;
