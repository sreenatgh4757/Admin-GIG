/* eslint-disable @typescript-eslint/no-explicit-any */

import clsx from 'clsx';
import React, { useEffect, useState } from 'react';
import CustomTextField from '../atoms/CustomTextField';

interface SearchableListProps {
  title?: string;
  itemsList: any[];
  selectedIdList: any[];
  onItemSelected: (item: any) => void;
  isSingleSelect?: boolean;
  isNotSearchable?: boolean;
  nestedScrollEnabled?: boolean;
  error?: string | null;
}

const SearchableList: React.FC<SearchableListProps> = ({
  title,
  itemsList,
  selectedIdList,
  onItemSelected,
  isSingleSelect,
  isNotSearchable,
  error,
}) => {
  const [initialize, setInitialize] = useState(true);
  const [selectedItemIds, setSelectedItemIds] = useState<any[]>([]);
  const [searchText, setSearchText] = useState<string>('');

  useEffect(() => {
    if (initialize) {
      setSelectedItemIds(selectedIdList);
      setInitialize(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialize]);

  const addItemToList = (id: any) => {
    setSelectedItemIds([...selectedItemIds, id]);
  };

  const removeItemFromList = (id: any) => {
    const updatedList = selectedItemIds.filter((_id) => {
      return _id !== id;
    });

    setSelectedItemIds(updatedList);
  };

  const handleSearchTextChange = (text: string) => {
    setSearchText(text);
  };

  const filteredItemsList = itemsList
    ? itemsList.filter((item) => {
        return (
          item.title &&
          item.title.toLowerCase().includes(searchText.toLowerCase())
        );
      })
    : [];
  return (
    <div className="flex-1 py-[10px]">
      {title && <p className="text-base text-black text-start">{title}</p>}
      {isNotSearchable ? (
        <div />
      ) : (
        <CustomTextField
          onChange={(val) => handleSearchTextChange(val as string)}
          placeHolder={'Search Skills'}
          value={searchText}
          error={error}
        />
      )}
      {
        <div className="flex-1 mt-8">
          <div className="overflow-y-scroll flex-1 no-scrollbar h-[200px]">
            {filteredItemsList.length > 0 &&
              filteredItemsList.map((item, index) => {
                const isSelected =
                  selectedItemIds.includes(item._id) ||
                  selectedItemIds.includes(item.title.toLowerCase()) ||
                  selectedItemIds.includes(item.title);
                const viewClass = clsx(
                  'flex flex-row item-center justify-between border rounded-[10px] m-1 p-3',
                  {
                    'bg-primary border-primary': isSelected,
                  },
                );
                const textClass = clsx('text-xs font-normal text-black', {
                  'text-white': isSelected,
                });
                const handleSingleOrMultiSelect = (item: any) => {
                  if (isSingleSelect) {
                    setSelectedItemIds([item._id]);
                  } else {
                    if (selectedItemIds.includes(item._id)) {
                      removeItemFromList(item._id);
                    } else {
                      addItemToList(item._id);
                    }
                  }
                };
                return (
                  <button
                    key={index}
                    onClick={() => {
                      handleSingleOrMultiSelect(item);
                      onItemSelected(item);
                    }}
                  >
                    <div className={viewClass}>
                      <p className={textClass}>{item.title}</p>
                    </div>
                  </button>
                );
              })}
          </div>
          <div className="flex w-full h-5 mt-2 px-2">
            <p className="text-left text-sm text-[#A2A2A6]">
              * Click a selected pill to unselect it.
            </p>
          </div>
        </div>
      }
    </div>
  );
};

export default SearchableList;
