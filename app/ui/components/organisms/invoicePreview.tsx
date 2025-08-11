import { LogoMain } from '@/public/assets';
import Image from 'next/image';

/* eslint-disable @typescript-eslint/no-explicit-any */
export default function InvoicePreview({
  invoice,
  setSelectedInvoice,
}: {
  invoice: any;
  setSelectedInvoice: any;
}) {
  return (
    <>
      {invoice && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="flex flex-col bg-white p-4 md:p-8 w-full md:w-[90%] lg:w-[60%] xl:w-[45%] min-h-[90vh] relative overflow-y-auto max-h-screen">
            <button
              onClick={() => setSelectedInvoice(null)}
              className="absolute top-1 right-3 text-gray-500 hover:text-gray-700 font-bold text-2xl"
            >
              ×
            </button>
            <div className="flex flex-1 flex-col w-full h-full p-2 md:p-4 tracking-wide">
              <div className="flex flex-col md:flex-row w-full h-24 md:h-24 items-center justify-between gap-4 md:gap-0">
                <h2 className="text-md xl:text-lg font-semibold text-primary text-center md:text-left">
                  A.R.M Technologies Limited
                </h2>
                <Image
                  src={LogoMain}
                  alt="TGS Hero"
                  className="w-32 h-32 xl:w-40 xl:h-40"
                />
              </div>
              <div className="flex w-full h-12 md:h-10 items-center justify-center md:justify-end p-2">
                <p className="text-lg xl:text-xl break-words">
                  Invoice Number: {invoice?.invoiceNumber}
                </p>
              </div>
              <div className="flex w-full h-auto md:h-10 items-center justify-center p-2 my-4 md:my-6">
                <p className="text-xl md:text-2xl xl:text-3xl font-semibold text-center">
                  £ {invoice?.totalCost} due on{' '}
                  {new Date(invoice?.endDate).toDateString()}
                </p>
              </div>
              <div className="flex flex-row my-4 uppercase w-full md:w-2/3">
                <div className="flex flex-col w-1/3 justify-between">
                  <span className="text-xs md:text-sm font-semibold text-black">
                    Billed to:
                  </span>
                  <span className="text-xs md:text-sm font-semibold text-black">
                    Date:
                  </span>
                </div>
                <div className="flex flex-col w-2/3 justify-between">
                  <span className="text-xs md:text-sm font-light text-[#555]">
                    A.R.M Technologies Limited
                  </span>
                  <span className="text-xs md:text-sm font-light text-[#555] capitalize">
                    {new Date(invoice?.createdAt).toDateString()}
                  </span>
                </div>
              </div>
              <InvoiceItemsHeader />
              <InvoiceItems invoice={invoice} />
              <InvoiceTotal invoice={invoice} />
            </div>
            <div className="flex w-full border-t-2 border-black items-center justify-center p-1 self-end mt-4">
              <p className="text-[10px] md:text-xs font-light text-[#555]">
                Contact - info@thegigsearch.com
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

const InvoiceItemsHeader = () => {
  return (
    <div className="flex w-full p-2 items-center justify-between text-[10px] md:text-sm font-semibold text-black border-b-2 border-black border-t">
      <div className="flex w-[35%] md:w-[32%]">
        <span className="text-[10px] md:text-xs">DATE</span>
      </div>
      <div className="flex w-[35%] md:w-[32%]">
        <span className="text-[10px] md:text-xs">CANDIDATE</span>
      </div>
      <div className="hidden md:flex w-[12%]">
        <span className="text-[10px] md:text-xs">RATE</span>
      </div>
      <div className="flex w-[15%] md:w-[12%]">
        <span className="text-[10px] md:text-xs">HOURS</span>
      </div>
      <div className="flex w-[15%] md:w-[12%] justify-end">
        <span className="text-[10px] md:text-xs">AMOUNT</span>
      </div>
    </div>
  );
};

const InvoiceItems = ({ invoice }: { invoice: any }) => {
  return (
    <>
      {Object.entries(invoice?.itemsByDate).map(([date, candidates]: any) => {
        const shiftDate = new Date(date);
        return (
          <div
            className="flex w-full flex-row p-2 items-center justify-between border-b"
            key={date}
          >
            <div className="flex flex-col w-full justify-between items-center gap-2">
              {candidates.map((candidate: any) => (
                <div
                  key={candidate?.candidateId}
                  className="flex flex-row w-full items-center justify-between"
                >
                  <div className="flex w-[35%] md:w-[32%]">
                    <span className="text-[10px] md:text-xs text-black">
                      {shiftDate.toDateString()}
                    </span>
                  </div>
                  <div className="flex w-[35%] md:w-[32%]">
                    <span className="text-[10px] md:text-xs text-black">
                      {candidate?.candidateFirstName}{' '}
                      {candidate?.candidateLastName}
                    </span>
                  </div>
                  <div className="hidden md:flex w-[12%]">
                    <span className="text-[10px] md:text-xs text-black">
                      £ {invoice?.perHourCost}
                    </span>
                  </div>
                  <div className="flex w-[15%] md:w-[12%]">
                    <span className="text-[10px] md:text-xs text-black">
                      {Math.floor(candidate?.hoursWorked)}:
                      {Math.round((candidate?.hoursWorked % 1) * 60)}
                    </span>
                  </div>
                  <div className="flex w-[15%] md:w-[12%] justify-end">
                    <span className="text-[10px] md:text-xs text-black">
                      £ {Math.round(candidate?.shiftTotal).toFixed(2)}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );
      })}
    </>
  );
};

const InvoiceTotal = ({ invoice }: { invoice: any }) => {
  const { subtotal, nic, vat, totalCost, fee } = invoice;
  return (
    <div className="flex w-1/2 flex-col justify-self-end self-end border-t-2 border-black p-2 mt-4">
      {[
        { label: 'Subtotal', value: subtotal },
        { label: 'NIC', value: nic },
        // { label: 'Holiday & Extras', value: holidayAndExtras },
        { label: 'Fee', value: fee },
        { label: 'VAT', value: vat },
        { label: 'Total', value: totalCost },
      ].map(
        (item) =>
          item.value && (
            <div
              key={item.label}
              className={`flex flex-row w-full justify-between items-center ${
                item.label === 'Total' ? 'border-t border-black p-1' : ''
              }`}
            >
              <div className="flex justify-end w-2/3">
                <span
                  className={`text-[10px] md:text-sm font-light text-[#555] ${
                    item.label === 'Total' ? 'font-semibold text-black' : ''
                  }`}
                >
                  {item.label}
                </span>
              </div>
              <div className="flex justify-end w-1/3">
                <span
                  className={`text-[10px] md:text-sm font-light text-[#555] ${
                    item.label === 'Total' ? 'font-semibold text-black' : ''
                  }`}
                >
                  £{' '}
                  {typeof item.value === 'number'
                    ? item.value.toFixed(2)
                    : item.value}
                </span>
              </div>
            </div>
          ),
      )}
    </div>
  );
};
