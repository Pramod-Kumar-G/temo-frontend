import { useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { FileText, Download, Share2 } from "lucide-react";
import { cn } from "@/lib/utils";

const documents = [
  { id: 1, title: "Project Proposal.pdf", size: "2.4 MB", date: "2024-03-15" },
  { id: 2, title: "Meeting Notes.docx", size: "156 KB", date: "2024-03-14" },
  { id: 3, title: "Budget Report.xlsx", size: "890 KB", date: "2024-03-13" },
  { id: 4, title: "Presentation.pptx", size: "5.2 MB", date: "2024-03-12" },
];

export function DocumentViewerPage() {
  const [selectedDoc, setSelectedDoc] = useState(documents[0]);

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold tracking-tight">Documents</h2>
        <p className="text-muted-foreground">View and manage your documents</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-1">
          <CardHeader>
            <CardTitle>Document List</CardTitle>
            <CardDescription>Select a document to view</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {documents.map((doc) => (
                <button
                  key={doc.id}
                  onClick={() => setSelectedDoc(doc)}
                  className={cn(
                    "w-full flex items-start gap-3 p-3 rounded-md text-left transition-colors",
                    selectedDoc.id === doc.id
                      ? "bg-accent"
                      : "hover:bg-accent/50",
                  )}
                >
                  <FileText className="h-5 w-5 mt-0.5 shrink-0" />
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-sm truncate">{doc.title}</p>
                    <p className="text-xs text-muted-foreground">
                      {doc.size} • {doc.date}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="lg:col-span-2">
          <CardHeader>
            <div className="flex items-start justify-between">
              <div>
                <CardTitle>{selectedDoc.title}</CardTitle>
                <CardDescription>
                  Last modified: {selectedDoc.date}
                </CardDescription>
              </div>
              <div className="flex gap-2">
                <Button variant="outline" size="icon">
                  <Share2 className="h-4 w-4" />
                </Button>
                <Button variant="outline" size="icon">
                  <Download className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="border rounded-lg p-8 min-h-[400px] bg-muted/20">
              <div className="flex items-center justify-center h-full">
                <div className="text-center space-y-4">
                  <FileText className="h-16 w-16 mx-auto text-muted-foreground" />
                  <div>
                    <p className="font-medium">Document Preview</p>
                    <p className="text-sm text-muted-foreground">
                      {selectedDoc.title}
                    </p>
                  </div>
                  <p className="text-xs text-muted-foreground max-w-sm">
                    In a real application, this would show the document content
                    using a PDF viewer, Word document renderer, or other
                    appropriate viewer.
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
