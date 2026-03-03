import {
  SET_DEFAULT_VALUES,
  SET_MY_ASSETS,
  SET_MY_NEW_ASSETS,
  SET_DELETE_MY_NEW_ASSETS,
  SET_SCREEN_DETAILS,
  SET_MYNEWDATA,
  SET_MYNEWDATA2,
} from "../types";

const initialState = {
  defaultValues: {
    imgValue: [],
    screenList: [
      {
        id: Math.random(),
        title: "Home Page",
        text1: "",
        img1: "",
        text2: "",
        img2: "",
        text3: "",
        img3: "",
        view1: [
          {
            text1: "",
            img1: "",
            text2: "",
            img2: "",
            text3: "",
            img3: "",
            view1: [
              {
                text1: "",
                img1: "",
                text2: "",
                img2: "",
                text3: "",
                img3: "",
                view1: [
                  {
                    text1: "",
                    img1: "",
                    text2: "",
                    img2: "",
                    text3: "",
                    img3: "",
                  },
                ],
              },
            ],
            view2: [
              {
                text1: "",
                img1: "",
                text2: "",
                img2: "",
                text3: "",
                img3: "",
                view1: [
                  {
                    text1: "",
                    img1: "",
                    text2: "",
                    img2: "",
                    text3: "",
                    img3: "",
                  },
                ],
              },
            ],
          },
        ],
        view2: [
          {
            text1: "",
            img1: "",
            text2: "",
            img2: "",
            text3: "",
            img3: "",
            view1: [
              {
                text1: "",
                img1: "",
                view1: [
                  {
                    text1: "",
                    img1: "",
                  },
                ],
              },
            ],
            view2: [
              {
                text1: "",
                img1: "",
                view1: [
                  {
                    text1: "",
                    img1: "",
                  },
                ],
              },
            ],
          },
        ],
      },
      {
        id: Math.random(),
        title: "Dheeraj",
        text1: "",
        img1: "",
        text2: "",
        img2: "",
        text3: "",
        img3: "",
        view1: [
          {
            text1: "",
            img1: "",
            text2: "",
            img2: "",
            text3: "",
            img3: "",
            view1: [
              {
                text1: "",
                img1: "",
                text2: "",
                img2: "",
                text3: "",
                img3: "",
                view1: [
                  {
                    text1: "",
                    img1: "",
                    text2: "",
                    img2: "",
                    text3: "",
                    img3: "",
                  },
                ],
              },
            ],
            view2: [
              {
                text1: "",
                img1: "",
                text2: "",
                img2: "",
                text3: "",
                img3: "",
                view1: [
                  {
                    text1: "",
                    img1: "",
                    text2: "",
                    img2: "",
                    text3: "",
                    img3: "",
                  },
                ],
              },
            ],
          },
        ],
        view2: [
          {
            text1: "",
            img1: "",
            text2: "",
            img2: "",
            text3: "",
            img3: "",
            view1: [
              {
                text1: "",
                img1: "",
                view1: [
                  {
                    text1: "",
                    img1: "",
                  },
                ],
              },
            ],
            view2: [
              {
                text1: "",
                img1: "",
                view1: [
                  {
                    text1: "",
                    img1: "",
                  },
                ],
              },
            ],
          },
        ],
      },
    ],
    textValue: [],
    viewValue: [],
    newData: [],
    nextId: 0,
    selectedComponent: "",
    selectedComponentValue: "",
  },
  // screenDetails: {
  //   id: Math.random(),
  //   title: "Home Page",
  //   text1: "",
  //   img1: "",
  //   text2: "",
  //   img2: "",
  //   text3: "",
  //   img3: "",
  //   view1: [
  //     {
  //       text1: "",
  //       img1: "",
  //       text2: "",
  //       img2: "",
  //       text3: "",
  //       img3: "",
  //       view1: [
  //         {
  //           text1: "",
  //           img1: "",
  //           text2: "",
  //           img2: "",
  //           text3: "",
  //           img3: "",
  //           view1: [
  //             {
  //               text1: "",
  //               img1: "",
  //               text2: "",
  //               img2: "",
  //               text3: "",
  //               img3: "",
  //             },
  //           ],
  //         },
  //       ],
  //       view2: [
  //         {
  //           text1: "",
  //           img1: "",
  //           text2: "",
  //           img2: "",
  //           text3: "",
  //           img3: "",
  //           view1: [
  //             {
  //               text1: "",
  //               img1: "",
  //               text2: "",
  //               img2: "",
  //               text3: "",
  //               img3: "",
  //             },
  //           ],
  //         },
  //       ],
  //     },
  //   ],
  //   view2: [
  //     {
  //       text1: "",
  //       img1: "",
  //       text2: "",
  //       img2: "",
  //       text3: "",
  //       img3: "",
  //       view1: [
  //         {
  //           text1: "",
  //           img1: "",
  //           view1: [
  //             {
  //               text1: "",
  //               img1: "",
  //               view1: [
  //                 {
  //                   text1: "",
  //                   img1: "",
  //                   view1: [
  //                     {
  //                       text1: "",
  //                       img1: "",
  //                     },
  //                   ],
  //                 },
  //               ],
  //               view2: [
  //                 {
  //                   text1: "",
  //                   img1: "",
  //                   view1: [
  //                     {
  //                       text1: "",
  //                       img1: "",
  //                     },
  //                   ],
  //                 },
  //               ],
  //             },
  //           ],
  //         },
  //       ],
  //       view2: [
  //         {
  //           text1: "",
  //           img1: "",
  //           view1: [
  //             {
  //               text1: "",
  //               img1: "",
  //               view1: [
  //                 {
  //                   text1: "",
  //                   img1: "",
  //                 },
  //               ],
  //             },
  //           ],
  //           view1: [
  //             {
  //               text1: "",
  //               img1: "",
  //               view1: [
  //                 {
  //                   text1: "",
  //                   img1: "",
  //                   view1: [
  //                     {
  //                       text1: "",
  //                       img1: "",
  //                     },
  //                   ],
  //                 },
  //               ],
  //               view2: [
  //                 {
  //                   text1: "",
  //                   img1: "",
  //                   view1: [
  //                     {
  //                       text1: "",
  //                       img1: "",
  //                       view1: [
  //                         {
  //                           text1: "",
  //                           img1: "",
  //                           view1: [
  //                             {
  //                               text1: "",
  //                               img1: "",
  //                             },
  //                           ],
  //                         },
  //                       ],
  //                       view2: [
  //                         {
  //                           text1: "",
  //                           img1: "",
  //                           view1: [
  //                             {
  //                               text1: "",
  //                               img1: "",
  //                               view1: [
  //                                 {
  //                                   text1: "",
  //                                   img1: "",
  //                                   view1: [
  //                                     {
  //                                       text1: "",
  //                                       img1: "",
  //                                       view1: [
  //                                         {
  //                                           text1: "",
  //                                           img1: "",
  //                                         },
  //                                       ],
  //                                     },
  //                                   ],
  //                                 },
  //                               ],
  //                             },
  //                           ],
  //                         },
  //                       ],
  //                     },
  //                   ],
  //                   view2: [
  //                     {
  //                       text1: "",
  //                       img1: "",
  //                       view1: [
  //                         {
  //                           text1: "",
  //                           img1: "",
  //                         },
  //                       ],
  //                       view2: [
  //                         {
  //                           text1: "",
  //                           img1: "",
  //                         },
  //                       ],
  //                       view3: [
  //                         {
  //                           text1: "",
  //                           img1: "",
  //                         },
  //                       ],
  //                     },
  //                   ],
  //                   view3: [
  //                     {
  //                       text1: "",
  //                       img1: "",
  //                       view1: [
  //                         {
  //                           text1: "",
  //                           img1: "",
  //                           view1: [
  //                             {
  //                               text1: "",
  //                               img1: "",
  //                             },
  //                           ],
  //                           view2: [
  //                             {
  //                               text1: "",
  //                               img1: "",
  //                             },
  //                           ],
  //                           view3: [
  //                             {
  //                               text1: "",
  //                               img1: "",
  //                             },
  //                           ],
  //                         },
  //                       ],
  //                       view2: [
  //                         {
  //                           text1: "",
  //                           img1: "",
  //                           view1: [
  //                             {
  //                               text1: "",
  //                               img1: "",
  //                             },
  //                           ],
  //                           view2: [
  //                             {
  //                               text1: "",
  //                               img1: "",
  //                             },
  //                           ],
  //                           view3: [
  //                             {
  //                               text1: "",
  //                               img1: "",
  //                             },
  //                           ],
  //                         },
  //                       ],
  //                       view3: [
  //                         {
  //                           text1: "",
  //                           img1: "",
  //                           view1: [
  //                             {
  //                               text1: "",
  //                               img1: "",
  //                             },
  //                           ],
  //                           view2: [
  //                             {
  //                               text1: "",
  //                               img1: "",
  //                             },
  //                           ],
  //                           view3: [
  //                             {
  //                               text1: "",
  //                               img1: "",
  //                             },
  //                           ],
  //                         },
  //                       ],
  //                     },
  //                   ],
  //                   view4: [
  //                     {
  //                       text1: "",
  //                       img1: "",
  //                       view1: [
  //                         {
  //                           text1: "",
  //                           img1: "",
  //                           view1: [
  //                             {
  //                               text1: "",
  //                               img1: "",
  //                             },
  //                           ],
  //                           view2: [
  //                             {
  //                               text1: "",
  //                               img1: "",
  //                             },
  //                           ],
  //                           view3: [
  //                             {
  //                               text1: "",
  //                               img1: "",
  //                             },
  //                           ],
  //                         },
  //                       ],
  //                       view2: [
  //                         {
  //                           text1: "",
  //                           img1: "",
  //                           view1: [
  //                             {
  //                               text1: "",
  //                               img1: "",
  //                             },
  //                           ],
  //                           view2: [
  //                             {
  //                               text1: "",
  //                               img1: "",
  //                             },
  //                           ],
  //                           view3: [
  //                             {
  //                               text1: "",
  //                               img1: "",
  //                             },
  //                           ],
  //                         },
  //                       ],
  //                       view3: [
  //                         {
  //                           text1: "",
  //                           img1: "",
  //                           view1: [
  //                             {
  //                               text1: "",
  //                               img1: "",
  //                             },
  //                           ],
  //                           view2: [
  //                             {
  //                               text1: "",
  //                               img1: "",
  //                             },
  //                           ],
  //                           view3: [
  //                             {
  //                               text1: "",
  //                               img1: "",
  //                             },
  //                           ],
  //                         },
  //                       ],
  //                     },
  //                   ],
  //                 },
  //               ],
  //             },
  //           ],
  //         },
  //       ],
  //     },
  //   ],
  // },
  screenDetails: {},
  // folderStructure: [{ name: "Root", isFolder: true, children: [] }],
  folderStructure: [
    {
      id: Math.random(),
      title: "Home Page",
      text1: "",
      img1: "",
      text2: "",
      img2: "",
      text3: "",
      img3: "",
      view1: [
        {
          text1: "",
          img1: "",
          text2: "",
          img2: "",
          text3: "",
          img3: "",
          view1: [
            {
              text1: "",
              img1: "",
              text2: "",
              img2: "",
              text3: "",
              img3: "",
              view1: [
                {
                  text1: "",
                  img1: "",
                  text2: "",
                  img2: "",
                  text3: "",
                  img3: "",
                },
              ],
            },
          ],
          view2: [
            {
              text1: "",
              img1: "",
              text2: "",
              img2: "",
              text3: "",
              img3: "",
              view1: [
                {
                  text1: "",
                  img1: "",
                  text2: "",
                  img2: "",
                  text3: "",
                  img3: "",
                },
              ],
            },
          ],
        },
      ],
      view2: [
        {
          text1: "",
          img1: "",
          text2: "",
          img2: "",
          text3: "",
          img3: "",
          view1: [
            {
              text1: "",
              img1: "",
              view1: [
                {
                  text1: "",
                  img1: "",
                },
              ],
            },
          ],
          view2: [
            {
              text1: "",
              img1: "",
              view1: [
                {
                  text1: "",
                  img1: "",
                },
              ],
            },
          ],
        },
      ],
    },
    {
      id: Math.random(),
      title: "Dheeraj",
      text1: "",
      img1: "",
      text2: "",
      img2: "",
      text3: "",
      img3: "",
      view1: [
        {
          text1: "",
          img1: "",
          text2: "",
          img2: "",
          text3: "",
          img3: "",
          view1: [
            {
              text1: "",
              img1: "",
              text2: "",
              img2: "",
              text3: "",
              img3: "",
              view1: [
                {
                  text1: "",
                  img1: "",
                  text2: "",
                  img2: "",
                  text3: "",
                  img3: "",
                },
              ],
            },
          ],
          view2: [
            {
              text1: "",
              img1: "",
              text2: "",
              img2: "",
              text3: "",
              img3: "",
              view1: [
                {
                  text1: "",
                  img1: "",
                  text2: "",
                  img2: "",
                  text3: "",
                  img3: "",
                },
              ],
            },
          ],
        },
      ],
      view2: [
        {
          text1: "",
          img1: "",
          text2: "",
          img2: "",
          text3: "",
          img3: "",
          view1: [
            {
              text1: "",
              img1: "",
              view1: [
                {
                  text1: "",
                  img1: "",
                },
              ],
            },
          ],
          view2: [
            {
              text1: "",
              img1: "",
              view1: [
                {
                  text1: "",
                  img1: "",
                },
              ],
            },
          ],
        },
      ],
    },
  ],
  selectedFolder: {
    name: "Root",
    isFolder: true,
    children: [],
  },
};

const defaultReducers = (state = initialState, action) => {
  switch (action.type) {
    case SET_DEFAULT_VALUES:
      return {
        ...state,
        defaultValues: action.payload,
      };
    case SET_MY_ASSETS:
      return {
        ...state,
        myAssetList: action.payload,
      };
    case SET_MY_NEW_ASSETS:
      return {
        ...state,
        newAssetCreated: action.payload,
      };
    case SET_DELETE_MY_NEW_ASSETS:
      return {
        ...state,
        deleteMyAssets: action.payload,
      };
    case SET_SCREEN_DETAILS:
      return {
        ...state,
        screenDetails: action.payload,
      };
    case SET_MYNEWDATA:
      return {
        ...state,
        folderStructure: action.payload,
      };
    case SET_MYNEWDATA2:
      return {
        ...state,
        selectedFolder: action.payload,
      };

    default:
      return state;
  }
};

export default defaultReducers;
