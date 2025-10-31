import { useState, useEffect } from "react";
import { Formik, Form } from "formik";
import { Button } from "../../components/Button";
import { dashboardValidationSchema } from "./validation";
import { Modal } from "../../components/Modal";
import { FormikField } from "../../components/FormikField";
import { PageHeader } from "../../components/PageHeader";
import ListItem from "../../components/ListItem/ListItem";
import { TypingAnimation } from "../../components/TypingAnimation";

type Item = {
  title: string;
  subtitle: string;
  createdDate: string;
};

const Dashboard = () => {
  const [isModalOpen, setModalOpen] = useState(false);
  const [items, setitems] = useState<Item[]>([]);
  const [editingIndex, setEditingIndex] = useState<number | null>(null);

  useEffect(() => {
    const saveditems = localStorage.getItem("items");
    if (saveditems) {
      setitems(JSON.parse(saveditems));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("items", JSON.stringify(items));
  }, [items]);

  const openModalForEdit = (index: number) => {
    setEditingIndex(index);
    setModalOpen(true);
  };

  const handleSubmit = (
    values: Item,
    { resetForm }: { resetForm: () => void }
  ) => {
    if (editingIndex !== null) {
      setitems((prev) => prev.map((t, i) => (i === editingIndex ? values : t)));
    } else {
      setitems((prev) => [...prev, values]);
    }
    resetForm();
    setEditingIndex(null);
    setModalOpen(false);
  };

  const handleDelete = (index: number) => {
    setitems((prev) => prev.filter((_, i) => i !== index));
  };

  return (
    <div
      className="w-full text-center p-6 h-screen bg-cover bg-center"
      style={{ backgroundImage: "url('/images/bg1.png')" }}
    >
      <TypingAnimation />

      <PageHeader title="Items List" onAddClick={() => setModalOpen(true)} />
      <div className="lg:w-4xl max-w-full flex flex-col gap-3 mx-auto mt-5 max-h-1/2 overflow-auto">
        {items.length === 0 ? (
          <p className="text-lg text-neutral-500">No items yet</p>
        ) : (
          items.map((item, index) => (
            <ListItem
              key={index}
              item={item}
              index={index}
              onEdit={openModalForEdit}
              onDelete={handleDelete}
            />
          ))
        )}
      </div>

      <Modal
        active={isModalOpen}
        title={editingIndex !== null ? "Edit Item" : "Add Item"}
        onClose={() => {
          setModalOpen(false);
          setEditingIndex(null);
        }}
      >
        <Formik
          initialValues={
            editingIndex !== null
              ? items[editingIndex]
              : { title: "", subtitle: "", createdDate: "" }
          }
          enableReinitialize
          validationSchema={dashboardValidationSchema}
          onSubmit={handleSubmit}
        >
          {({ isSubmitting }) => (
            <Form className="grid grid-cols-2 gap-4 p-4">
              <FormikField
                name="title"
                label="Title"
                placeholder="Please enter your title"
              />
              <FormikField
                name="subtitle"
                label="Subtitle"
                placeholder="Please enter your subtitle"
              />
              <FormikField
                name="createdDate"
                label="Created Date"
                type="date"
                placeholder="Please enter your created date"
              />
              <div className="col-span-2 flex justify-center gap-2 mt-4">
                <Button
                  variant="secondary"
                  size="lg"
                  onClick={() => {
                    setModalOpen(false);
                    setEditingIndex(null);
                  }}
                >
                  Cancel
                </Button>
                <Button
                  variant="primary"
                  size="lg"
                  type="submit"
                  disabled={isSubmitting}
                >
                  Save
                </Button>
              </div>
            </Form>
          )}
        </Formik>
      </Modal>
    </div>
  );
};

export default Dashboard;
